import { claimStart } from '@/core/lib/play/concordat/sim/state/create'
import type { ConcordatState } from '@/types/games/concordat'

/**
 * Tribes form first land at moment
 * @param {ConcordatState} state - Game
 * @return {void}
 */

export const runSpawns = (state: ConcordatState): void => {
  for (const player of state.players) {
    if (!player.spawnAt || player.spawnAt > state.tick) continue

    player.spawnAt = 0
    if (state.owner[player.start]) {
      player.alive = false
      player.eliminatedAt = state.tick
      continue
    }
    claimStart(state, player)
  }
}
