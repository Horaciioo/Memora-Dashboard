import { forbidden, invalidInput, notFound } from '@/core/lib/errors'
import { parseFormValues } from '@/core/lib/forms'
import { createProtectedRoute } from '@/core/lib/http/route'
import { readSealState, sealValues } from '@/core/services/auth/SealService'
import { assertAccountInScope } from '@/core/services/auth/ScopeService'
import { loadTarget, resolveActor } from '@/core/services/members/admin'
import {
  assertDivisionAssignable,
  assertMemberAssignable,
  BELOW_LEAD_ROLES,
  deleteMember,
  memberFields,
  readMember,
  updateMember,
} from '@/core/services/members/MemberService'
import { recordEvent } from '@/core/services/system/activity/ActivityService'
import { summariseChange } from '@/core/services/system/activity/changes'
import { Permissions } from '@/utils/constants/access/permissions'

export const GET = createProtectedRoute({
  permission: Permissions.MemberRead,
  descriptor: { summary: 'Read a moderator file', tags: ['members'] },
  handler: async ({ params, access, session, scope }) => {
    if (!access.isResponsable || (params.id === session.id && !access.isAdmin)) throw notFound()
    await assertAccountInScope(params.id, await scope(), session.id)

    const detail = await readMember(params.id, access.can(Permissions.MemberNoteRead))
    if (!access.isAdmin && !BELOW_LEAD_ROLES.includes(detail.summary.role)) throw notFound()

    return detail
  },
})

export const PATCH = createProtectedRoute({
  permission: Permissions.MemberUpdate,
  descriptor: { summary: 'Edit a moderator', tags: ['members'] },
  handler: async ({ params, raw, session, access, scope }) => {
    if (!access.isResponsable) throw forbidden()
    await assertAccountInScope(params.id, await scope(), session.id)
    const fields = await memberFields(access.isAdmin)

    const parsed = parseFormValues(fields, raw, { fillMissing: true })
    if (!parsed.ok) throw invalidInput(parsed.issues)

    const [before, { isUnsealed }] = await Promise.all([readMember(params.id), readSealState()])

    await assertDivisionAssignable(
      parsed.values,
      access.isAdmin,
      before.summary.division?.id ?? null
    )

    await assertMemberAssignable(
      parsed.values,
      {
        id: session.id,
        role: session.role,
        isAdmin: access.isAdmin,
        isSystem: access.isSystem,
      },
      params.id
    )

    const member = await updateMember(params.id, parsed.values, session.isRoot)

    // Journal only a real change
    const change = summariseChange(
      fields,
      sealValues(before.values, isUnsealed),
      sealValues(parsed.values, isUnsealed)
    )

    if (change) {
      await recordEvent({
        eventType: 'MemberUpdated',
        actorId: session.id,
        subjectId: member.id,
        targetType: 'member',
        targetId: member.id,
        summary: member.displayName,
        change,
      })
    }

    return member
  },
})

export const DELETE = createProtectedRoute({
  permission: Permissions.MemberDelete,
  descriptor: { summary: 'Delete a moderator', tags: ['members'] },
  handler: async (context) => {
    // Same limits as the Admin tab
    const actor = await resolveActor(context)
    const { id } = context.params
    await loadTarget(id, actor)

    const member = await readMember(id)
    await deleteMember(id)

    await recordEvent({
      eventType: 'MemberDeleted',
      actorId: actor.id,
      targetType: 'member',
      summary: member.summary.displayName,
    })

    return { id }
  },
})
