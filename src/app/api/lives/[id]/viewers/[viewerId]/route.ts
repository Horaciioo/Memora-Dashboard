import { createProtectedRoute } from '@/core/lib/http/route'
import { viewerSanctions } from '@/core/services/lives/monitoring/LiveInsightService'
import { readLive } from '@/core/services/lives/LiveService'
import { Permissions } from '@/utils/constants/access/permissions'

export const GET = createProtectedRoute({
  permission: Permissions.LiveRead,
  descriptor: { summary: 'Read the past sanctions of a viewer', tags: ['lives'] },
  handler: async ({ params, session, scope }) => {
    const perimeter = await scope()
    await readLive(params.id, perimeter, session.id, session.permissions)
    return viewerSanctions(params.id, params.viewerId, perimeter)
  },
})
