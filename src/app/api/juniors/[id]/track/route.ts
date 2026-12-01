import { forbidden, invalidInput } from '@/core/lib/errors'
import { createProtectedRoute } from '@/core/lib/http/route'
import { academyScope } from '@/core/services/academy/AcademyScope'
import { juniorAccount } from '@/core/services/academy/AcademyService'
import { isPlacement } from '@/core/lib/academy/journey/steering'
import {
  placeJunior,
  readParkour,
  resignJunior,
} from '@/core/services/academy/parkour/ParkourService'
import { recordEvent } from '@/core/services/system/activity/ActivityService'
import { PARKOUR_COPY } from '@/declarations/academy/parkour'
import { STEERING_COPY } from '@/declarations/academy/steering'
import { FORM_COPY } from '@/declarations/ui/copy/forms/form'
import { Permissions } from '@/utils/constants/access/permissions'

export const GET = createProtectedRoute({
  permission: Permissions.AcademyRead,
  descriptor: { summary: 'Read where a junior stands on the PIM journey', tags: ['academy'] },
  handler: async ({ params, session, access }) =>
    readParkour(params.id, academyScope(session, access)),
})

export const POST = createProtectedRoute({
  permission: Permissions.AcademyManage,
  descriptor: {
    summary: 'Record the resignation of a junior',
    tags: ['academy'],
  },
  handler: async ({ params, raw, session, access }) => {
    const scope = academyScope(session, access)
    const { accountId } = await juniorAccount(params.id, scope)

    if (raw.action === 'resign') {
      // Only responsable or above records departure
      if (!access.isResponsable) throw forbidden()

      await resignJunior(params.id, scope, session.id)
      await recordEvent({
        eventType: 'ParkourMoved',
        actorId: session.id,
        subjectId: accountId,
        targetType: 'junior',
        targetId: params.id,
        summary: PARKOUR_COPY.resigned,
      })
    } else if (raw.action === 'place') {
      if (!access.isResponsable) throw forbidden()
      if (typeof raw.milestone !== 'string' || !isPlacement(raw.milestone)) {
        throw invalidInput([{ field: 'milestone', message: STEERING_COPY.placeNotAllowed }])
      }

      await placeJunior(params.id, raw.milestone, scope)
      await recordEvent({
        eventType: 'ParkourMoved',
        actorId: session.id,
        subjectId: accountId,
        targetType: 'junior',
        targetId: params.id,
        summary: STEERING_COPY.summaryPlaced,
      })
    } else {
      throw invalidInput([{ field: 'action', message: FORM_COPY.notAnOption }])
    }

    return readParkour(params.id, scope)
  },
})
