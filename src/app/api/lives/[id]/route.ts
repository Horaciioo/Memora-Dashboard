import { forbidden, invalidInput } from '@/core/lib/errors'
import { createProtectedRoute } from '@/core/lib/http/route'
import { renameLive } from '@/core/services/lives/monitoring/LiveDataService'
import { deleteLive, moveLive, readLive } from '@/core/services/lives/LiveService'
import { recordEvent } from '@/core/services/system/activity/ActivityService'
import { LIVE_STATUS_REGISTRY } from '@/declarations/lives/registries'
import { FORM_COPY } from '@/declarations/ui/copy/forms/form'
import { Permissions } from '@/utils/constants/access/permissions'
import { LiveStatuses } from '@/utils/constants/live/lives'
import type { LiveStatusName } from '@/utils/constants/live/lives'

export const GET = createProtectedRoute({
  permission: Permissions.LiveRead,
  descriptor: { summary: 'Read one live', tags: ['lives'] },
  handler: async ({ params, session, scope }) =>
    readLive(params.id, await scope(), session.id, session.permissions),
})

export const PATCH = createProtectedRoute({
  permission: Permissions.LiveRead,
  descriptor: { summary: 'Start, end or cancel a live', tags: ['lives'] },
  handler: async ({ params, raw, session, access, scope }) => {
    // A title alone renames a finished live
    if (typeof raw.title === 'string' && raw.status === undefined) {
      if (!access.isResponsable) throw forbidden()
      await readLive(params.id, await scope(), session.id, session.permissions)
      await renameLive(params.id, raw.title)

      return readLive(params.id, await scope(), session.id, session.permissions)
    }

    const status = String(raw.status ?? '')
    if (!LIVE_STATUS_REGISTRY.has(status)) {
      throw invalidInput([{ field: 'status', message: FORM_COPY.notAnOption }])
    }

    // Announcers move a live, coordinators only start or end it
    const perimeter = await scope()
    const live = await readLive(params.id, perimeter, session.id, session.permissions)
    const canAnnounce = access.can(Permissions.LiveAnnounce)
    if (!canAnnounce && (!live.isCoordinating || status === LiveStatuses.Cancelled)) {
      throw forbidden()
    }

    await moveLive(params.id, status as LiveStatusName, session.id, perimeter)

    await recordEvent({
      eventType: 'LiveMoved',
      actorId: session.id,
      targetType: 'live',
      targetId: params.id,
      summary: LIVE_STATUS_REGISTRY.label(status as LiveStatusName),
    })

    return readLive(params.id, perimeter, session.id, session.permissions)
  },
})

export const DELETE = createProtectedRoute({
  permission: Permissions.LiveRead,
  descriptor: { summary: 'Erase a finished live and its data', tags: ['lives'] },
  handler: async ({ params, session, access }) => {
    if (!access.isResponsable) throw forbidden()

    await deleteLive(params.id)
    await recordEvent({
      eventType: 'LiveDeleted',
      actorId: session.id,
      targetType: 'live',
      targetId: params.id,
      summary: 'Live supprimé',
    })

    return { id: params.id }
  },
})
