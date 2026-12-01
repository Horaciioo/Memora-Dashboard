import type { PlayGameName } from '@/utils/constants/games/play'
import type { PlayProfileView } from '@/types/games/play/profile'
import type { PlayPresence } from '@/types/games/play/lobby'

/**
 * Play side of the Admin tab
 * @typedef {Object} PlayAdminState
 */

export interface PlayAdminState extends PlayProfileView {
  presence: PlayPresence | null
}

/**
 * Moderator on Play admin board
 * @typedef {Object} PlayAdminRow
 */

export interface PlayAdminRow {
  accountId: string
  name: string
  avatarUrl: string | null
  xp: number
  level: number
  bonusXp: number
  played: number
  isBanned: boolean
  // Creators the player moderates for
  youtuberIds: string[]
}

/**
 * Play admin board with totals
 * @typedef {Object} PlayAdminBoard
 */

export interface PlayAdminBoard {
  players: PlayAdminRow[]
  // Creators in console order
  youtubers: { id: string; name: string; avatarUrl: string | null; bannerUrl?: string | null }[]
  totals: { players: number; active: number; banned: number; xp: number }
}

/**
 * Admin journal Play line
 * @typedef {Object} PlayAdminLog
 */

export interface PlayAdminLog {
  id: string
  summary: string
  // Kind of line
  eventLabel: string | null
  createdAt: string
  actorName: string | null
  subjectId: string | null
  subjectName: string | null
  // Done by the Administration
  isAdminAction: boolean
}

/**
 * One page of the Play journal
 * @typedef {Object} PlayAdminLogPage
 */

export interface PlayAdminLogPage {
  entries: PlayAdminLog[]
  total: number
  pages: number
  page: number
}

/**
 * Figures above the Play journal
 * @typedef {Object} PlayAdminLogStats
 */

export interface PlayAdminLogStats {
  last24h: number
  week: number
  adminWeek: number
}

/**
 * Figures of Play for admin
 * @typedef {Object} PlayAdminStats
 */

export interface PlayAdminDay {
  // Local day
  date: string
  finished: number
  // Distinct players in finished game
  players: number
  xp: number
  // Minutes played over the finished games
  minutes: number
  byGame: Partial<Record<PlayGameName, number>>
}

/**
 * Player of the week by XP
 * @typedef {Object} PlayAdminLeader
 */

export interface PlayAdminLeader {
  accountId: string
  name: string
  avatarUrl: string | null
  xp: number
  played: number
}

export interface PlayAdminStats {
  // Last thirty days
  days: PlayAdminDay[]
  // Finished games per hour
  hours: number[]
  leaders: PlayAdminLeader[]
  lobby: number
  running: number
  finishedToday: number
  finishedWeek: number
  activeWeek: number
  games: { game: PlayGameName; finished: number; week: number }[]
}

/**
 * Play settings the admins steer
 * @typedef {Object} PlayConfigView
 */

export interface PlayConfigView {
  featuredGames: PlayGameName[]
  featuredBoostOn: boolean
  featuredBoostPercent: number
  featuredBoostUntil: string | null
  globalBoostOn: boolean
  globalBoostPercent: number
  globalBoostUntil: string | null
  tablesPaused: boolean
  announcement: string | null
  announcementOn: boolean
}
