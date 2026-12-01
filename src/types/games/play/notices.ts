import type { PlayGameName, PlayNoticeKindName } from '@/utils/constants/games/play'

/**
 * News waiting for a member
 * @typedef {Object} PlayNoticeView
 */

export interface PlayNoticeView {
  id: string
  kind: PlayNoticeKindName
  sessionId: string
  game: PlayGameName
  // Closed call to Memora
  isEveryone: boolean
  // Who invites
  actor: { name: string; avatarUrl: string | null }
  createdAt: string
}
