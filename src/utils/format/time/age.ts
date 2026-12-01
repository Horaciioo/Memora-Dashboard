import { DAY_MS, HOUR_MS, MINUTE_MS } from '@/utils/constants/time'

/**
 * Short age of a moment
 * @param {string} iso - Past moment
 * @param {number} [now] - Present moment
 * @return {string} - Compact age
 */

export const formatShortAge = (iso: string, now: number = Date.now()): string => {
  const age = Math.max(0, now - Date.parse(iso))
  if (age < MINUTE_MS) return 'maintenant'
  if (age < HOUR_MS) return `${Math.floor(age / MINUTE_MS)} min`
  if (age < DAY_MS) return `${Math.floor(age / HOUR_MS)} h`

  return `${Math.floor(age / DAY_MS)} j`
}
