import { distanceBetween } from '@/core/lib/play/concordat/map'
import { seaAround, seaPath, shoresNear } from '@/core/lib/play/concordat/navy/path'
import { CONCORDAT } from '@/declarations/play/concordat/rules'
import type { ConcordatState } from '@/types/games/concordat'
import { ConcordatTerrains } from '@/utils/constants/games/concordat'

const { navy } = CONCORDAT

/**
 * Sea way of landing start
 * @typedef {Object} ConcordatSailRoute
 */

export interface ConcordatSailRoute {
  way: number[]
  landing: number
  distance: number
}

// Own coast tiles of a nation
const COAST_TICKS = 20
const coastCache = new WeakMap<ConcordatState, { tick: number; coasts: Map<number, number[]> }>()

const coastsOf = (state: ConcordatState, playerId: number): number[] => {
  let held = coastCache.get(state)
  if (!held || state.tick - held.tick >= COAST_TICKS || state.tick < held.tick) {
    held = { tick: state.tick, coasts: new Map() }
    coastCache.set(state, held)
  }
  let coasts = held.coasts.get(playerId)
  if (!coasts) {
    coasts = []
    for (let index = 0; index < state.owner.length; index++) {
      if (
        state.owner[index] === playerId &&
        state.map.terrain[index] !== ConcordatTerrains.Sea &&
        seaAround(state.map, index).length
      )
        coasts.push(index)
    }
    held.coasts.set(playerId, coasts)
  }

  return coasts
}

// Own coast tiles nearest to tile
const nearestCoasts = (
  state: ConcordatState,
  playerId: number,
  tile: number
): { tile: number; distance: number }[] => {
  const best: { tile: number; distance: number }[] = []

  for (const index of coastsOf(state, playerId)) {
    if (state.owner[index] !== playerId) continue

    // Full list takes tile beating farthest
    const distance = distanceBetween(index, tile, state.map.width)
    if (best.length >= navy.starts && distance >= best[best.length - 1].distance) continue

    let at = best.length
    while (at > 0 && best[at - 1].distance > distance) at--
    best.splice(at, 0, { tile: index, distance })
    if (best.length > navy.starts) best.pop()
  }

  return best
}

/**
 * Sea way from nearest own coast
 * @param {ConcordatState} state - Game
 * @param {number} playerId - Sender
 * @param {number} tile - Land tile aimed at
 * @return {ConcordatSailRoute | null} - Way
 */

export const sailRoute = (
  state: ConcordatState,
  playerId: number,
  tile: number
): ConcordatSailRoute | null => {
  const shores = shoresNear(state.map, state.owner, tile)
  const coasts = nearestCoasts(state, playerId, tile)
  if (!shores.length || !coasts.length) return null

  const starts = coasts.flatMap((coast) => seaAround(state.map, coast.tile))
  const goals = shores.flatMap((shore) => seaAround(state.map, shore))
  const way = seaPath(state.map, starts, goals)
  if (!way) return null

  // The shore the boat reached
  const end = way[way.length - 1]
  const landing = shores.find((shore) => seaAround(state.map, shore).includes(end)) ?? shores[0]

  return { way, landing, distance: coasts[0].distance }
}

/**
 * Land tile to head for
 * @param {ConcordatState} state - Game
 * @param {number} playerId - Sender
 * @param {number} target - Nation aimed at
 * @return {number} - Tile
 */

export const aimTileOf = (state: ConcordatState, playerId: number, target: number): number => {
  const me = state.players[playerId - 1]
  const { width, terrain } = state.map
  const from = me.capital >= 0 ? me.capital : me.start
  let best = -1
  let gap = Infinity

  for (let index = 0; index < state.owner.length; index++) {
    if (state.owner[index] !== target || terrain[index] === ConcordatTerrains.Sea) continue

    const distance = from >= 0 ? distanceBetween(index, from, width) : 0
    if (distance < gap) {
      gap = distance
      best = index
    }
  }

  return best
}

/**
 * Sea way of new warship
 * @param {ConcordatState} state - Game
 * @param {number} playerId - Owner
 * @param {number} target - Sea tile aimed at
 * @return {number[] | null} - Way
 */

export const warRoute = (
  state: ConcordatState,
  playerId: number,
  target: number
): number[] | null => {
  const starts = nearestCoasts(state, playerId, target).flatMap((coast) =>
    seaAround(state.map, coast.tile)
  )

  return starts.length ? seaPath(state.map, starts, [target]) : null
}
