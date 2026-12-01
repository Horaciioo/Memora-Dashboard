import { createProtectedRoute } from '@/core/lib/http/route'
import { readTurns } from '@/core/lib/intelligence/conversation/read'
import {
  readConversation,
  saveConversation,
} from '@/core/services/intelligence/ConversationService'
import { Permissions } from '@/utils/constants/access/permissions'

export const GET = createProtectedRoute({
  permission: Permissions.IntelligenceUse,
  descriptor: { summary: 'Read one conversation', tags: ['assistant'] },
  handler: ({ params, session }) => readConversation(params.id, session.id),
})

export const PUT = createProtectedRoute({
  permission: Permissions.IntelligenceUse,
  descriptor: { summary: 'Keep the lines of a conversation', tags: ['assistant'] },
  handler: ({ params, raw, session }) => saveConversation(params.id, session.id, readTurns(raw)),
})
