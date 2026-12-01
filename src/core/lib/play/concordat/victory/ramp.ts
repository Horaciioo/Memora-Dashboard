import { ticksOf } from '@/core/lib/play/concordat/sim/tables'
import { CONCORDAT } from '@/declarations/play/concordat/rules'
import type { ConcordatState } from '@/types/games/concordat'

const { victory } = CONCORDAT

/**
 * How far game aged to end
 * @param {ConcordatState} state - Game
 * @return {number} - Progress
 */

export const rampOf = (state: ConcordatState): number => {
  const start = ticksOf(victory.rampStartMinutes * 60)
  const finish =
    state.endTick > start ? state.endTick : start + ticksOf(victory.rampFallbackMinutes * 60)
  // Line reaches floor before clock ends
  const end = start + (finish - start) * victory.rampShare

  return Math.min(1, Math.max(0, (state.tick - start) / (end - start)))
}

/**
 * Land share needed to dominate now
 * @param {ConcordatState} state - Game
 * @return {number} - Share
 */

export const dominationNeed = (state: ConcordatState): number =>
  victory.dominationShare - (victory.dominationShare - victory.dominationEndShare) * rampOf(state)

/**
 * Seconds dominant side holds share
 * @param {ConcordatState} state - Game
 * @return {number} - Seconds
 */

export const dominationHold = (state: ConcordatState): number =>
  victory.dominationSeconds + victory.dominationHoldSeconds * rampOf(state)
