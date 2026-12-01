import { labelComponents } from '@/core/lib/play/concordat/map/grid'
import type { ConcordatMap } from '@/types/games/concordat'
import { ConcordatTerrains } from '@/utils/constants/games/concordat'

// Labels per map & side
const cache = new WeakMap<ConcordatMap, { land?: Int32Array; sea?: Int32Array }>()

// Connected groups on one shore side
const labelsOf = (map: ConcordatMap, side: 'land' | 'sea'): Int32Array => {
  const held = cache.get(map) ?? {}
  cache.set(map, held)
  if (held[side]) return held[side]

  const mask = map.terrain.map((value) =>
    (value === ConcordatTerrains.Sea) === (side === 'sea') ? 1 : 0
  )
  held[side] = labelComponents(mask, map.width, map.height).label

  return held[side]
}

/**
 * Landmass label per tile
 * @param {ConcordatMap} map - Map
 * @return {Int32Array} - Label per tile
 */

export const landmassesOf = (map: ConcordatMap): Int32Array => labelsOf(map, 'land')

/**
 * Water body per tile label
 * @param {ConcordatMap} map - Map
 * @return {Int32Array} - Label per tile
 */

export const watersOf = (map: ConcordatMap): Int32Array => labelsOf(map, 'sea')

/**
 * Label the lands & the waters now
 * @param {ConcordatMap} map - Map
 * @return {void}
 */

export const warmRegions = (map: ConcordatMap): void => {
  landmassesOf(map)
  watersOf(map)
}
