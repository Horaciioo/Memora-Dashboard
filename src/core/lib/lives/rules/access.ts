import { LiveStatuses } from '@/utils/constants/live/lives'
import type { LiveStatusName } from '@/utils/constants/live/lives'
import { HOUR_MS, MINUTE_MS } from '@/utils/constants/time'

/**
 * Whether a live may be entered
 * @typedef {'open' | 'early' | 'over'} LiveAccess
 */

export type LiveAccess = 'open' | 'early' | 'over'

/**
 * Where live stands for joiners
 * @param {Object} live - Live coordinates
 * @param {LiveStatusName} live.status - Live status
 * @param {Date} live.plannedStartAt - Planned start
 * @param {Date} now - Current moment
 * @param {number} prepMinutes - Minutes open before start
 * @return {LiveAccess} - Open
 */

export const liveAccess = (
  live: { status: LiveStatusName; plannedStartAt: Date },
  now: Date,
  prepMinutes: number
): LiveAccess => {
  if (live.status === LiveStatuses.Ended || live.status === LiveStatuses.Cancelled) return 'over'
  if (live.status === LiveStatuses.Live) return 'open'

  return +now >= +live.plannedStartAt - prepMinutes * MINUTE_MS ? 'open' : 'early'
}

/**
 * Whether closed live may come back
 * @param {Object} live - Live coordinates
 * @param {LiveStatusName} live.status - Live status
 * @param {Date | null} live.endedAt - Closing moment
 * @param {Date} now - Current moment
 * @param {number} recentHours - Hours a closed live stays shown
 * @return {boolean} - Can be reopened
 */

export const isReopenable = (
  live: { status: LiveStatusName; endedAt: Date | null },
  now: Date,
  recentHours: number
): boolean =>
  live.status === LiveStatuses.Ended &&
  live.endedAt !== null &&
  +now - +live.endedAt < recentHours * HOUR_MS
