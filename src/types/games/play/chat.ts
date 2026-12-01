import type { PlayMessageKindName } from '@/utils/constants/games/play'

/**
 * One line of a game chat
 * @typedef {Object} PlayMessageView
 */

export interface PlayMessageView {
  id: string
  kind: PlayMessageKindName
  body: string
  createdAt: string
  author: { id: string; name: string; avatarUrl: string | null }
}

/**
 * Member callable to a game
 * @typedef {Object} PlayCandidate
 */

export interface PlayCandidate {
  id: string
  displayName: string
  avatarUrl: string | null
}

/**
 * Member the picker can call
 * @typedef {Object} PlayInviteCandidate
 */

export interface PlayInviteCandidate extends PlayCandidate {
  // Finished game shared with caller
  hasPlayedWith: boolean
  // Ms of the latest shared game
  playedAt: number
  // Sat at a table lately
  isRecent: boolean
  // Accepted friend of the caller
  isFriend: boolean
}
