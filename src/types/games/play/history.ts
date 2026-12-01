import type { PlayGameName } from '@/utils/constants/games/play'

/**
 * One finished game of a player
 * @typedef {Object} PlayHistoryEntry
 */

export interface PlayHistoryEntry {
  sessionId: string
  game: PlayGameName
  rank: number | null
  outcome: 'WIN' | 'DRAW' | 'LOSS' | null
  xp: number
  score: number
  players: number
  finishedAt: string
  // Seconds between start and end, null when never started
  durationSeconds: number | null
  // Everyone at the table, best rank first
  table: PlayHistorySeat[]
  // One counter of the viewer, shaped by the game
  fact: { key: string; value: number } | null
}

/**
 * Seat of a finished game
 * @typedef {Object} PlayHistorySeat
 */

export interface PlayHistorySeat {
  accountId: string
  name: string
  avatarUrl: string | null
  isBot: boolean
  isMe: boolean
  rank: number | null
  score: number
}

/**
 * One page of the history
 * @typedef {Object} PlayHistoryPage
 */

export interface PlayHistoryPage {
  entries: PlayHistoryEntry[]
  // Seat id to resume after, null on the last page
  nextCursor: string | null
}
