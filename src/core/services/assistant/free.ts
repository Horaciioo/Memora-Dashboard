import 'server-only'

import { isShort } from '@/core/lib/assistant/talk/chat'
import { chatReply } from '@/core/services/assistant/chat'
import { askMistral } from '@/core/services/assistant/mistral'
import { speak } from '@/core/services/assistant/reply'
import type { AssistantProposal } from '@/types/assistant'
import type { SessionUser } from '@/types/people/auth'

/**
 * Answer a sentence no intent claimed
 * @param {string} text - What the member wrote
 * @param {string} pathname - Page on screen
 * @param {SessionUser} session - Whitelisted member, the route checked it
 * @return {Promise<AssistantProposal>} - Talk, never an action
 */

export const freeReply = async (
  text: string,
  pathname: string,
  session: SessionUser
): Promise<AssistantProposal> => {
  const local = chatReply(text, pathname, session.displayName)
  if (local.status !== 'unknown' || isShort(text)) return local

  const lines = await askMistral(text, session.id)

  return lines ? speak({ intent: null, lines: lines.map((line) => ({ text: line })) }) : local
}
