import { CONCORDAT } from '@/declarations/play/concordat/rules'
import type { ConcordatState } from '@/types/games/concordat'

const { sim } = CONCORDAT

/**
 * Troops per border tile of defender
 * @param {ConcordatState} state - Game
 * @param {number} attacker - Attacking player
 * @param {number} defender - Defending player
 * @param {number} guard - Troops defender put against push
 * @return {number} - Defense density
 */

export const defenseDensity = (
  state: ConcordatState,
  attacker: number,
  defender: number,
  guard = 0
): number => {
  if (!defender) return sim.neutralDensity

  const target = state.players[defender - 1]
  const density = (target.troops + guard * sim.guardWeight) / Math.max(1, target.front.size)

  // Small neighbour of giant resists
  const giant = state.players[attacker - 1]
  const resists = giant.tiles >= sim.resistanceRatio * target.tiles

  return resists ? density * (1 + sim.resistanceBonus) : density
}
