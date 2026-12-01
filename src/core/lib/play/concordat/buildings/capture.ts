import { buildingsAt } from '@/core/lib/play/concordat/buildings/rules'
import { emit } from '@/core/lib/play/concordat/sim/emit'
import { ticksOf } from '@/core/lib/play/concordat/sim/tables'
import { CONCORDAT } from '@/declarations/play/concordat/rules'
import type { ConcordatState } from '@/types/games/concordat'

/**
 * Tile changed hands buildings pass
 * @param {ConcordatState} state - Game
 * @param {number} tile - Tile
 * @param {number} from - Previous owner
 * @param {number} to - New owner
 * @return {void}
 */

export const settleBuildingOnCapture = (
  state: ConcordatState,
  tile: number,
  from: number,
  to: number
): void => {
  const stack = from ? buildingsAt(state, tile) : []
  if (!stack.length) return

  state.isSystemsDirty = true
  for (const building of stack) {
    if (!to) {
      state.buildings = state.buildings.filter((other) => other !== building)
      continue
    }
    building.owner = to
    building.readyAt = state.tick + ticksOf(CONCORDAT.buildings.repairSeconds)
  }
  emit(state, { tick: state.tick, kind: 'built', actor: to, victim: from, tile })
}
