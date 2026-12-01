import { readInteger, readNode } from '@/declarations/configurations/readers'

/**
 * Setting the host picks inside bounds
 * @typedef {Object} PlayRange
 * @property {number} initial - Default value
 * @property {number} min - Lowest
 * @property {number} max - Highest
 */

export interface PlayRange {
  initial: number
  min: number
  max: number
}

/**
 * Read a host range
 * @param {unknown} value - Raw node
 * @param {string} path - Config path
 * @param {PlayRange} fallback - Fallback range
 * @return {PlayRange} - Bounded range
 */

export const readRange = (value: unknown, path: string, fallback: PlayRange): PlayRange => {
  const node = readNode(value, path)
  const min = readInteger(node.min, { path: `${path}.min`, fallback: fallback.min, min: 1 })
  const max = readInteger(node.max, { path: `${path}.max`, fallback: fallback.max, min })
  const initial = readInteger(node.default, {
    path: `${path}.default`,
    fallback: fallback.initial,
    min,
    max,
  })

  return { initial, min, max }
}
