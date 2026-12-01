import { createProtectedRoute } from '@/core/lib/http/route'
import { readLive } from '@/core/services/lives/LiveService'
import { stopStint } from '@/core/services/lives/team/ModStintService'
import { Permissions } from '@/utils/constants/access/permissions'

export const POST = createProtectedRoute({
  permission: Permissions.LiveRead,
  descriptor: { summary: 'Stop moderating a live', tags: ['lives'] },
  handler: async ({ params, session, scope }) => {
    // Only a live of member perimeter
    await readLive(params.id, await scope(), session.id, session.permissions)
    await stopStint(params.id, session.id)

    // Null answer reads as failure
    return { stopped: true }
  },
})
