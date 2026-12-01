import { forbidden, invalidInput } from '@/core/lib/errors'
import { createProtectedRoute } from '@/core/lib/http/route'
import {
  ABSENCE_FIELDS,
  REVIEW_FIELDS,
  removeAbsence,
  reviewAbsence,
  updateAbsence,
} from '@/core/services/absences/AbsenceService'
import { recordEvent } from '@/core/services/system/activity/ActivityService'
import { notify } from '@/core/services/system/NotificationService'
import { ABSENCE_STATUS_REGISTRY } from '@/declarations/reference/registries'
import { FORM_COPY } from '@/declarations/ui/copy/forms/form'
import { Permissions } from '@/utils/constants/access/permissions'
import { AbsenceStatuses } from '@/utils/constants/organisation/absences'
import { type AbsenceStatusName } from '@/utils/constants/organisation/workflow'
import { absenceSentence } from '@/utils/format/domains/absences'
import { formatDayRange } from '@/utils/format/time/dates'

export const PATCH = createProtectedRoute({
  fields: [...REVIEW_FIELDS, ...ABSENCE_FIELDS],
  partial: true,
  descriptor: { summary: 'Settle or edit an absence', tags: ['absences'] },
  handler: async ({ params, raw, body, session, access }) => {
    // Without an outcome the request edits dates and reason, the owner's included
    if (raw.status === undefined) {
      const edited = await updateAbsence(params.id, session.id, access.isAdmin, body)

      await recordEvent({
        eventType: 'AbsenceEdited',
        actorId: session.id,
        subjectId: edited.accountId,
        targetType: 'absence',
        targetId: edited.id,
        summary: formatDayRange(edited.startDate, edited.endDate),
      })

      return edited
    }

    // Settling an absence is a responsable's gesture
    if (!access.can(Permissions.AbsenceReview)) throw forbidden()

    const status = String(raw.status)
    if (!ABSENCE_STATUS_REGISTRY.has(status)) {
      throw invalidInput([{ field: 'status', message: FORM_COPY.notAnOption }])
    }

    const absence = await reviewAbsence(
      params.id,
      status as AbsenceStatusName,
      session.id,
      access.isAdmin,
      body
    )

    await recordEvent({
      eventType: 'AbsenceReviewed',
      actorId: session.id,
      subjectId: absence.accountId,
      targetType: 'absence',
      targetId: absence.id,
      summary: ABSENCE_STATUS_REGISTRY.label(status),
    })

    // Taken into account reads as a sentence of its own
    const isApproved = status === AbsenceStatuses.Approved

    await notify({
      kind: isApproved ? 'AbsenceAcknowledged' : 'AbsenceReviewed',
      recipients: [absence.accountId],
      actorId: session.id,
      target: 'absence',
      targetId: absence.id,
      subject: isApproved
        ? `du ${absenceSentence(absence.startDate, absence.endDate)}`
        : ABSENCE_STATUS_REGISTRY.label(status),
    })

    return absence
  },
})

export const DELETE = createProtectedRoute({
  descriptor: { summary: 'Withdraw an absence request', tags: ['absences'] },
  handler: async ({ params, session, access }) => {
    await removeAbsence(
      params.id,
      session.id,
      access.isAdmin,
      access.can(Permissions.AbsenceReview)
    )

    return { id: params.id }
  },
})
