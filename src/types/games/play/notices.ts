import type { PlayGameName, PlayNoticeKindName } from '@/utils/constants/games/play'

/**
 * News waiting for a member: an invitation, a revenge, a followed game
 * @typedef {Object} PlayNoticeView
 */

export interface PlayNoticeView {
  id: string
  kind: PlayNoticeKindName
  sessionId: string
  game: PlayGameName
  // A call to all of Memora is only closed
  isEveryone: boolean
  // Who invites, or hosts the followed game
  actor: { name: string; avatarUrl: string | null }
  createdAt: string
}
