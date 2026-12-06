import { SEASON_SETTINGS } from '@/declarations/configurations/settings/season'
import { DEFAULT_ZONE } from '@/declarations/ui/dates'

/**
 * Christmas window check
 * @param {Date} [now] - Moment tested
 * @return {boolean} - True during the season
 */

export const isChristmas = (now: Date = new Date()): boolean => {
  // Same zone on server & client
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: DEFAULT_ZONE,
    month: '2-digit',
    day: '2-digit',
  }).format(now)
  const day = Number(parts.replace('/', ''))
  const { christmasFrom, christmasTo } = SEASON_SETTINGS

  // Window may cross New Year
  return christmasFrom <= christmasTo
    ? day >= christmasFrom && day <= christmasTo
    : day >= christmasFrom || day <= christmasTo
}
