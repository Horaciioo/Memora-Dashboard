import { createProtectedRoute } from '@/core/lib/http/route'
import { readPlayCard } from '@/core/services/play'
import { Permissions } from '@/utils/constants/access/permissions'

export const GET = createProtectedRoute({
  permission: Permissions.PlayAccess,
  descriptor: { summary: 'Read the card of a Play player', tags: ['play'] },
  handler: async ({ params, session }) => readPlayCard(params.id, session.id),
})
