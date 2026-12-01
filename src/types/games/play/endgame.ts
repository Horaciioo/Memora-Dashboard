import type { PlayTrophyRarity } from '@/declarations/play/progress/trophies'
import type { PlayXpPartName } from '@/declarations/play/progress/xp'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import type { PlayLevelView } from '@/types/games/play/profile'

/**
 * One line of the XP a game paid
 * @typedef {Object} PlayXpPart
 * @property {PlayXpPartName} key - What it pays for
 * @property {number} xp - XP, negative for a cut
 */

export interface PlayXpPart {
  key: PlayXpPartName
  xp: number
}

/**
 * Level standing before and after a game
 * @typedef {Object} PlayRewardLadder
 */

export interface PlayRewardLadder {
  before: PlayLevelView
  after: PlayLevelView
}

/**
 * XP screen of a finished game, as its player reads it
 * @typedef {Object} PlayRewardView
 */

export interface PlayRewardView {
  gained: number
  parts: PlayXpPart[]
  game: PlayRewardLadder
  global: PlayRewardLadder
  // Group quest boost still running for the reader
  questBoost: { percent: number; until: string } | null
}

/**
 * One figure of the end page
 * @typedef {Object} PlayEndStat
 */

export interface PlayEndStat {
  key: string
  label: string
  value: string
}

/**
 * Title won on a counter of the game, held by whoever led the table
 * @typedef {Object} PlayEndAward
 */

export interface PlayEndAward {
  key: string
  label: string
  value: number
  accountId: string
  name: string
  avatarUrl: string | null
  isMe: boolean
}

/**
 * Career of the reader in the game just played
 * @typedef {Object} PlayEndCareer
 */

export interface PlayEndCareer {
  played: number
  wins: number
  winRate: number
  streak: number
  bestStreak: number
}

/**
 * Trophy won as a game ended
 * @typedef {Object} PlayEndTrophy
 */

export interface PlayEndTrophy {
  key: string
  label: string
  goal: string
  icon: IconName
  rarity: PlayTrophyRarity
  // Levels it paid
  levels: number
}

/**
 * Everything the end page tells about a finished game
 * @typedef {Object} PlayEndReport
 */

export interface PlayEndReport {
  place: { rank: number; total: number } | null
  winner: { accountId: string; name: string; avatarUrl: string | null } | null
  stats: PlayEndStat[]
  awards: PlayEndAward[]
  trophies: PlayEndTrophy[]
  career: PlayEndCareer | null
}
