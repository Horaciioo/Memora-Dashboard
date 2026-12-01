import { neighborsOf, NEIGHBOR_SLOTS } from '@/core/lib/play/concordat/map'
import { eliminate } from '@/core/lib/play/concordat/sim/combat/fall'
import { transferTile } from '@/core/lib/play/concordat/sim/tiles'
import { CONCORDAT } from '@/declarations/play/concordat/rules'
import type { ConcordatState } from '@/types/games/concordat'
import { ConcordatTerrains } from '@/utils/constants/games/concordat'

const { sim } = CONCORDAT
const near = new Int32Array(NEIGHBOR_SLOTS)

/**
 * Cut land falls to nation
 * @param {ConcordatState} state - Game
 * @param {number} attacker - Nation around the piece
 * @param {number} defender - Nation holding the piece
 * @param {number} from - Tile of defender next to attacker
 * @param {Set<number>} spared - Tiles of pieces checked this turn
 * @return {number} - Tiles taken
 */

export const claimPocket = (
  state: ConcordatState,
  attacker: number,
  defender: number,
  from: number,
  spared = new Set<number>()
): number => {
  if (state.owner[from] !== defender || spared.has(from)) return 0

  const { width, height } = state.map
  const seen = new Set<number>([from])
  const stack = [from]
  let touches = false
  while (stack.length) {
    const tile = stack.pop() as number
    const count = neighborsOf(tile, width, height, near)
    for (let slot = 0; slot < count; slot++) {
      const next = near[slot]
      const holder = state.owner[next]
      if (holder === attacker) touches = true
      if (holder === attacker || seen.has(next)) continue
      if (!holder && state.map.terrain[next] === ConcordatTerrains.Sea) continue

      // Free land or third power exit
      if (holder !== defender) return markSpared(spared, seen, 0)

      seen.add(next)
      // Big enough for nation main body
      if (seen.size > sim.pocketMax) return markSpared(spared, seen, 0)
      stack.push(next)
    }
  }

  // Nation walled in or smaller piece
  const defenderTiles = state.players[defender - 1].tiles
  const isMain = seen.size < defenderTiles && seen.size * 2 > defenderTiles
  if (!touches || isMain) return markSpared(spared, seen, 0)

  for (const tile of seen) transferTile(state, tile, attacker)

  return seen.size
}

// Checked piece skips walk
const markSpared = (spared: Set<number>, seen: Set<number>, taken: number): number => {
  for (const tile of seen) spared.add(tile)

  return taken
}

/**
 * Small nation falls whole to breaker
 * @param {ConcordatState} state - Game
 * @param {number} attacker - Nation that took the last tile
 * @param {number} defender - Nation falling
 * @return {void}
 */

export const collapseNation = (state: ConcordatState, attacker: number, defender: number): void => {
  const fallen = state.players[defender - 1]
  if (fallen.tiles > 0) {
    for (let tile = 0; tile < state.owner.length; tile++) {
      if (state.owner[tile] === defender) transferTile(state, tile, attacker)
    }
  }
  eliminate(state, fallen, attacker)
}
