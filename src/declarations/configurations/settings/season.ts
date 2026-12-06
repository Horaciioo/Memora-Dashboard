import season from '@/configurations/system/season.json'
import { readInteger } from '@/declarations/configurations/readers'

const read = (key: keyof typeof season, fallback: number, min: number, max?: number) =>
  readInteger(season[key], { path: `system/season.${key}`, fallback, min, max })

/**
 * Season window & snow bounds
 * @type {Record<keyof typeof season, number>}
 */

export const SEASON_SETTINGS = {
  // Month & day as MMDD
  christmasFrom: read('christmasFrom', 1201, 101, 1231),
  christmasTo: read('christmasTo', 106, 101, 1231),
  splashFlakes: read('splashFlakes', 110, 0, 200),
  frameFlakes: read('frameFlakes', 70, 0, 200),
  // Round soft flakes
  flakeMinPx: read('flakeMinPx', 2, 1, 20),
  flakeMaxPx: read('flakeMaxPx', 6, 1, 40),
  // Six branch crystals
  crystalMinPx: read('crystalMinPx', 12, 4, 40),
  crystalMaxPx: read('crystalMaxPx', 26, 4, 60),
  crystalEvery: read('crystalEvery', 5, 1, 50),
  fallMinMs: read('fallMinMs', 8000, 1000),
  fallMaxMs: read('fallMaxMs', 18_000, 1000),
  swayMinMs: read('swayMinMs', 2400, 500),
  swayMaxMs: read('swayMaxMs', 5200, 500),
  driftMaxPx: read('driftMaxPx', 60, 0, 200),
}
