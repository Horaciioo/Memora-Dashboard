import type { PlayGameName } from '@/utils/constants/games/play'
import type { PlayHistoryEntry } from '@/types/games/play/history'
import type { PlayPresence } from '@/types/games/play/lobby'
import type { PlayRelation } from '@/types/games/play/friends'

/**
 * Level standing
 * @typedef {Object} PlayLevelView
 */

export interface PlayLevelView {
  level: number
  into: number
  needed: number | null
}

/**
 * Totals of one game or all
 * @typedef {Object} PlayTotalsView
 */

export interface PlayTotalsView {
  xp: number
  level: PlayLevelView
  played: number
  wins: number
  draws: number
  losses: number
  streak?: number
  winRate?: number
}

/**
 * Counters every stat tile reads
 * @typedef {Object} PlayTileTotals
 */

export interface PlayTileTotals extends PlayTotalsView {
  bestStreak: number
  playSeconds: number
  tournamentsWon: number
}

/**
 * Levels & stats of a player
 * @typedef {Object} PlayProfileView
 */

export interface PlayProfileView {
  global: PlayTileTotals & {
    bonusXp: number
    winRate: number
    tournamentsPlayed: number
  }
  ban: { since: string; reason: string | null } | null
  // Trophy keys on the showcase
  pins: string[]
  // Day each trophy was won
  wonAt: Record<string, string>
  games: (PlayTileTotals & {
    game: PlayGameName
    abandons: number
    tournamentsPlayed: number
    extra: Record<string, number>
  })[]
  maxLevel: number
}

/**
 * Personal Play bell event
 * @typedef {Object} PlayActivityView
 * @property {string} ref - Game
 */

export interface PlayActivityView {
  id: string
  kind: 'XP' | 'LEVEL' | 'QUEST' | 'TROPHY'
  xp: number
  level: number | null
  ref: string | null
  createdAt: string
  isRead: boolean
}

/**
 * Row of a game ranking
 * @typedef {Object} PlayLeader
 */

export interface PlayLeader {
  rank: number
  accountId: string
  name: string
  avatarUrl: string | null
  xp: number
  level: number
  wins: number
  played: number
}

/**
 * One record on a player sheet
 * @typedef {Object} PlayRecordView
 * @property {string} key - Stable key
 * @property {PlayGameName | null} game - Game
 * @property {string} label - What it measures
 * @property {string} value - Written value
 */

export interface PlayRecordView {
  key: string
  game: PlayGameName | null
  label: string
  value: string
}

/**
 * Player sheet beyond level & figures
 * @typedef {Object} PlaySheetView
 */

export interface PlaySheetView {
  // Most played first
  topGames: { game: PlayGameName; played: number }[]
  records: PlayRecordView[]
  recent: PlayHistoryEntry[]
  lastSeenAt: string | null
  // Table the player sits at now
  presence: PlayPresence | null
}

/**
 * Player card with portrait & figures
 * @typedef {Object} PlayCardView
 */

export interface PlayCardView {
  accountId: string
  name: string
  avatarUrl: string | null
  level: PlayLevelView
  xp: number
  played: number
  wins: number
  winRate: number
  bestStreak: number
  lastSeenAt: string | null
  presence: PlayPresence | null
  relation: PlayRelation
  requestId: string | null
  topGames: { game: PlayGameName; played: number; level: number }[]
  recent: Pick<
    PlayHistoryEntry,
    'sessionId' | 'game' | 'outcome' | 'rank' | 'players' | 'finishedAt' | 'xp'
  >[]
}
