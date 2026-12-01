import { invalidInput } from '@/core/lib/errors'
import { readHours } from '@/core/lib/calendar/hours'
import { createProtectedRoute } from '@/core/lib/http/route'
import {
  answerOwnPresence,
  moveOnRoster,
  readLiveRoster,
} from '@/core/services/lives/team/RosterService'
import { recordEvent } from '@/core/services/system/activity/ActivityService'
import { ATTENDANCE_STATUS_REGISTRY } from '@/declarations/calendar/registries'
import { FORM_COPY } from '@/declarations/ui/copy/forms/form'
import { Permissions } from '@/utils/constants/access/permissions'
import { AttendanceStatuses } from '@/utils/constants/organisation/meetings'
import type { AttendanceStatusName } from '@/utils/constants/organisation/workflow'

export const GET = createProtectedRoute({
  permission: Permissions.LiveRead,
  descriptor: { summary: 'Read the roll-call of a live', tags: ['lives'] },
  handler: async ({ params, query, session, scope }) =>
    readLiveRoster(
      params.id,
      await scope(),
      session.id,
      session.permissions,
      // Mod View asks for Responsables too
      query.get('leadership') === '1'
    ),
})

export const PATCH = createProtectedRoute({
  permission: Permissions.LiveRead,
  descriptor: { summary: 'Move a member on the roll-call of a live', tags: ['lives'] },
  handler: async ({ params, raw, session, scope }) => {
    const accountId = String(raw.accountId ?? '')
    const status = String(raw.status ?? '')
    if (!accountId || !ATTENDANCE_STATUS_REGISTRY.has(status)) {
      throw invalidInput([{ field: 'status', message: FORM_COPY.notAnOption }])
    }

    // Coordinator rights folded in
    const roster = await moveOnRoster({
      id: params.id,
      accountId,
      status: status as AttendanceStatusName,
      scope: await scope(),
      viewerId: session.id,
      held: session.permissions,
    })

    await recordEvent({
      eventType: 'LiveRosterMoved',
      actorId: session.id,
      subjectId: accountId,
      targetType: 'live',
      targetId: params.id,
      summary: ATTENDANCE_STATUS_REGISTRY.label(status as AttendanceStatusName),
    })

    return roster
  },
})

// Answers a convened member may give
const OWN_ANSWERS: string[] = [AttendanceStatuses.Present, AttendanceStatuses.Absent]

export const POST = createProtectedRoute({
  permission: Permissions.LiveRead,
  descriptor: { summary: 'Answer the roll-call of a live for oneself', tags: ['lives'] },
  handler: async ({ params, raw, session, scope }) => {
    const status = String(raw.status ?? '')
    if (!OWN_ANSWERS.includes(status)) {
      throw invalidInput([{ field: 'status', message: FORM_COPY.notAnOption }])
    }

    await answerOwnPresence(
      params.id,
      await scope(),
      session.id,
      status as AttendanceStatusName,
      readHours(raw)
    )

    return { status }
  },
})
