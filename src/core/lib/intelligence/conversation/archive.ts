import { CONVERSATION_SETTINGS } from '@/declarations/intelligence/history'
import { HOUR_MS } from '@/utils/constants/time'

/**
 * Time left before archive
 * @param {Date | number} updatedAt - Last line moment
 * @param {number} [now] - Present moment
 * @return {number} - Milliseconds left
 */

export const timeBeforeArchive = (updatedAt: Date | number, now: number = Date.now()): number =>
  Math.max(0, Number(updatedAt) + CONVERSATION_SETTINGS.archiveHours * HOUR_MS - now)
