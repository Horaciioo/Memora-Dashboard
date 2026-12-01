import { readBounds, readNode, readNumber } from '@/declarations/configurations/readers'
import type { Bounds } from '@/declarations/configurations/readers'
import { PlayBotKinds } from '@/utils/constants/games/play'
import type { PlayBotKindName } from '@/utils/constants/games/play'

// Levels in menu order
export const LEVELS = Object.values(PlayBotKinds)

/**
 * Number read per level
 * @param {unknown} value - Raw node
 * @param {string} path - Config path
 * @param {number} fallback - Fallback value
 * @return {Record<PlayBotKindName, number>} - Per level
 */

export const perLevel = (
  value: unknown,
  path: string,
  fallback: number
): Record<PlayBotKindName, number> => {
  const node = readNode(value, path)

  return Object.fromEntries(
    LEVELS.map((level) => [
      level,
      readNumber(node[level], { path: `${path}.${level}`, fallback, min: 0 }),
    ])
  ) as Record<PlayBotKindName, number>
}

/**
 * Milliseconds range
 * @param {unknown} value - Raw node
 * @param {string} path - Config path
 * @return {Bounds} - Range
 */

export const delay = (value: unknown, path: string): Bounds =>
  readBounds(value, { path, fallback: { min: 1000, max: 2500 } })
