import type { ConcordatMap } from '@/types/games/concordat'
import { ConcordatTerrains } from '@/utils/constants/games/concordat'

// Widest water a boat marks
const CROSSING_WIDTH = 3
const CROSSING_GAP = 14

// Crossings per map
const cache = new WeakMap<ConcordatMap, number[]>()

// Middle tile of narrow water run
const scan = (map: ConcordatMap, vertical: boolean, found: Set<number>): void => {
  const { width, height, terrain } = map
  const lines = vertical ? width : height
  const length = vertical ? height : width
  const at = (line: number, step: number): number =>
    vertical ? step * width + line : line * width + step
  const isWater = (tile: number): boolean => terrain[tile] === ConcordatTerrains.Sea

  for (let line = 0; line < lines; line++) {
    let step = 1
    while (step < length - 1) {
      if (!isWater(at(line, step)) || isWater(at(line, step - 1))) {
        step++
        continue
      }
      let end = step
      while (end < length && isWater(at(line, end))) end++
      if (end < length && end - step <= CROSSING_WIDTH)
        found.add(at(line, step + ((end - step) >> 1)))
      step = end
    }
  }
}

/**
 * Narrow waters between two banks
 * @param {ConcordatMap} map - Map
 * @return {number[]} - Tiles
 */

export const crossingsOf = (map: ConcordatMap): number[] => {
  const known = cache.get(map)
  if (known) return known

  const found = new Set<number>()
  scan(map, false, found)
  scan(map, true, found)

  // One boat per cell not string
  const taken = new Set<number>()
  const spread: number[] = []
  for (const tile of [...found].sort((a, b) => a - b)) {
    const key =
      Math.floor((tile % map.width) / CROSSING_GAP) +
      Math.floor(tile / map.width / CROSSING_GAP) * map.width
    if (taken.has(key)) continue
    taken.add(key)
    spread.push(tile)
  }
  cache.set(map, spread)

  return spread
}
