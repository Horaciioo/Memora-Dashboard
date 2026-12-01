import type { TeamChatScope, TeamMentionKind } from '@/declarations/lives/teamChat'

/**
 * Note a member left on a viewer during a live
 * @typedef {Object} LiveNote
 * @property {string} id - Note identifier
 * @property {string | null} authorId - Member who wrote it
 * @property {string} authorName - Display name
 * @property {string} viewerLogin - Viewer the note is about
 * @property {string} body - Note text
 * @property {string} at - ISO moment
 */

export interface LiveNote {
  id: string
  authorId: string | null
  authorName: string
  viewerLogin: string
  body: string
  at: string
}

/**
 * Message of the internal chat of a live
 * @typedef {Object} LiveTeamMessage
 * @property {string} id - Message
 * @property {string} authorId - Author
 * @property {string} body - Text
 * @property {TeamMentionKind[]} mentions - Who it calls
 * @property {TeamChatScope} scope - Room it was written in
 * @property {LiveTeamReaction[]} reactions - Emoji left on it
 * @property {string} createdAt - Sent moment
 */

export interface LiveTeamMessage {
  id: string
  authorId: string
  body: string
  mentions: TeamMentionKind[]
  scope: TeamChatScope
  reactions: LiveTeamReaction[]
  createdAt: string
}

/**
 * One emoji and who left it
 * @typedef {Object} LiveTeamReaction
 * @property {string} emoji - Emoji
 * @property {string[]} accountIds - Members who left it
 */

export interface LiveTeamReaction {
  emoji: string
  accountIds: string[]
}

/**
 * Page of internal chat, oldest first
 * @typedef {Object} LiveTeamPage
 * @property {LiveTeamMessage[]} messages - Messages
 * @property {string | null} nextCursor - Older page, none at the start
 */

export interface LiveTeamPage {
  messages: LiveTeamMessage[]
  nextCursor: string | null
}
