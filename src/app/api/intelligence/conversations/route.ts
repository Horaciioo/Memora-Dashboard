import { createProtectedRoute } from '@/core/lib/http/route'
import { listConversations } from '@/core/services/intelligence/ConversationService'
import { Permissions } from '@/utils/constants/access/permissions'

export const GET = createProtectedRoute({
  permission: Permissions.IntelligenceUse,
  descriptor: { summary: 'List the latest conversations', tags: ['assistant'] },
  handler: ({ session }) => listConversations(session.id),
})
