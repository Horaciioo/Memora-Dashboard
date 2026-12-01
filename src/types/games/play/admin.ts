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
 * One moderator on the Play admin board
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
 * Play admin board: every moderator and the totals above them
 * @typedef {Object} PlayAdminBoard
 */

export interface PlayAdminBoard {
  players: PlayAdminRow[]
  // Creators in the order of the console
  youtubers: { id: string; name: string; avatarUrl: string | null; bannerUrl?: string | null }[]
  totals: { players: number; active: number; banned: number; xp: number }
}

/**
 * One Play line of the admin journal
 * @typedef {Object} PlayAdminLog
 */

export interface PlayAdminLog {
  id: string
  summary: string
  // Kind of line, as the journal names it
  eventLabel: string | null
  createdAt: string
  actorName: string | null
  subjectId: string | null
  subjectName: string | null
  // Done by the Administration, not by play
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
 * Figures of Play for the admin page
 * @typedef {Object} PlayAdminStats
 */

export interface PlayAdminDay {
  // Local day, YYYY-MM-DD
  date: string
  finished: number
  // Distinct human players seated in a game finished that day
  players: number
  xp: number
  // Minutes played over the finished games
  minutes: number
  byGame: Partial<Record<PlayGameName, number>>
}

/**
 * Player of the week by XP earned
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
  // Last thirty days, oldest first, empty days kept
  days: PlayAdminDay[]
  // Games finished per hour of the day over the thirty days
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
 * Play settings the admins steer, dates as ISO text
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
