import type { ModerationKind } from '@prisma/client'
import type { AttendanceStatusName } from '@/utils/constants/organisation/workflow'

/**
 * One past sanction of a viewer
 * @typedef {Object} ViewerSanction
 * @property {string} id - Log line
 * @property {ModerationKind} kind - Gesture
 * @property {number | null} durationSeconds - Timeout length
 * @property {string | null} reason - Reason
 * @property {string | null} messageExcerpt - Message it answered
 * @property {string | null} actorName - Who did it
 * @property {string | null} actorAvatar - Their picture
 * @property {string | null} actorPlatformId - Their platform account
 * @property {string} liveTitle - Live it happened on
 * @property {boolean} fromPanel - Applied from the panel
 * @property {string | null} offenseId - Panel offence applied
 * @property {number | null} rung - Panel rung applied
 * @property {string} occurredAt - ISO moment
 */

export interface ViewerSanction {
  id: string
  kind: ModerationKind
  durationSeconds: number | null
  reason: string | null
  messageExcerpt: string | null
  actorName: string | null
  actorAvatar: string | null
  actorPlatformId: string | null
  liveTitle: string
  fromPanel: boolean
  offenseId: string | null
  rung: number | null
  occurredAt: string
}

/**
 * Private comment a member left on a viewer
 * @typedef {Object} ViewerComment
 * @property {string} id - Comment identifier
 * @property {string} body - Text
 * @property {string | null} authorName - Member who wrote it
 * @property {string | null} authorAvatar - Portrait of who wrote it
 * @property {string} createdAt - ISO moment
 */

export interface ViewerComment {
  id: string
  body: string
  authorName: string | null
  authorAvatar: string | null
  createdAt: string
}

/**
 * Watch word the team shares on a channel
 * @typedef {Object} SharedWord
 * @property {string} id - Word identifier
 * @property {string} term - Word or phrase
 * @property {string | null} authorName - Member who added it
 */

export interface SharedWord {
  id: string
  term: string
  authorName: string | null
}

/**
 * One stored chat message
 * @typedef {Object} ChatHistoryMessage
 * @property {string} id - Identifier
 * @property {string} body - Text
 * @property {string} sentAt - ISO moment
 * @property {string | null} liveId - Live it was sent in
 * @property {'LIVE' | 'IMPORT'} source - Where it comes from
 * @property {boolean} deleted - Removed by a moderator
 * @property {'HELD' | 'APPROVED' | 'DENIED' | null} hold - Automod outcome, none when never held
 */

export interface ChatHistoryMessage {
  id: string
  body: string
  sentAt: string
  liveId: string | null
  source: 'LIVE' | 'IMPORT'
  deleted: boolean
  hold: 'HELD' | 'APPROVED' | 'DENIED' | null
}

/**
 * Chat history of a viewer on a channel
 * @typedef {Object} ViewerChatHistory
 * @property {ChatHistoryMessage[]} messages - Newest first
 * @property {string | null} nextCursor - Following page
 * @property {number} total - Messages known
 * @property {string | null} firstKnownAt - Earliest known message
 * @property {'LIVE' | 'IMPORT' | null} firstSource - Source of the earliest one
 * @property {boolean} isComplete - Nothing earlier exists
 */

export interface ViewerChatHistory {
  messages: ChatHistoryMessage[]
  nextCursor: string | null
  total: number
  firstKnownAt: string | null
  firstSource: 'LIVE' | 'IMPORT' | null
  isComplete: boolean
}

/**
 * Activity of one moderator on a live
 * @typedef {Object} ModeratorInspect
 * @property {string} accountId - Moderator
 * @property {string} name - Display name
 * @property {string | null} avatar - Avatar address
 * @property {AttendanceStatusName | null} attendance - Roll-call answer
 * @property {boolean} isAbsent - On approved leave now
 * @property {number} activeSeconds - Time active in the Mod View
 * @property {{ id: string, kind: ModerationKind, targetLogin: string | null, durationSeconds: number | null, reason: string | null, fromPanel: boolean, onBehalfOf: string | null, occurredAt: string }[]} gestures - Latest gestures
 */

export interface ModeratorInspect {
  accountId: string
  name: string
  avatar: string | null
  attendance: AttendanceStatusName | null
  isAbsent: boolean
  activeSeconds: number
  gestures: {
    id: string
    kind: ModerationKind
    targetLogin: string | null
    durationSeconds: number | null
    reason: string | null
    fromPanel: boolean
    onBehalfOf: string | null
    occurredAt: string
  }[]
}
