import { intentRefusal } from '@/core/lib/play/concordat/sim/combat/intents'
import { troopCap } from '@/core/lib/play/concordat/sim/economy'
import { tileNoise } from '@/core/lib/play/concordat/sim/rng'
import { botViewOf, isOpenTarget } from '@/core/lib/play/concordat/bots/view'
import { isPushing, zoneTileOf } from '@/core/lib/play/concordat/bots/zone'
import { CONCORDAT } from '@/declarations/play/concordat/rules'
import type { ConcordatIntent, ConcordatPlayerState, ConcordatState } from '@/types/games/concordat'

const { tribe: tribeRules, difficulties } = CONCORDAT.powers
const tribe = { ...tribeRules, difficulties }

/**
 * What tribe remembers between decisions
 * @typedef {Object} ConcordatTribeMemory
 */

export interface ConcordatTribeMemory {
  nextAt: number
  // Share of ceiling that wakes it
  trigger: number
  reserve: number
  // Percent of troops one push sends
  expand: number
}

/**
 * Pace & push of the powers
 * @param {ConcordatState} state - Game
 * @return {{ tempo: number; push: number }} - Delay factor & engagement factor
 */

export const temperOf = (state: ConcordatState): { tempo: number; push: number } =>
  tribe.difficulties[state.temper ?? 'normal']

// Value between two bounds
const between = (range: readonly number[], playerId: number, salt: number): number =>
  range[0] + (range[1] - range[0]) * tileNoise(playerId * 7919 + salt, 17)

/**
 * Fresh memory of a tribe
 * @param {ConcordatState} state - Game
 * @param {number} playerId - Tribe
 * @return {ConcordatTribeMemory} - Memory
 */

export const tribeMemoryOf = (state: ConcordatState, playerId: number): ConcordatTribeMemory => ({
  nextAt: state.tick + Math.floor(between(tribe.thinkTicks, playerId, 1) * temperOf(state).tempo),
  trigger: between(tribe.trigger, playerId, 2),
  reserve: between(tribe.reserve, playerId, 3),
  expand: Math.min(60, Math.round(between(tribe.expand, playerId, 4) * temperOf(state).push)),
})

// Neighbour worth fighting first
const rivalOf = (
  state: ConcordatState,
  player: ConcordatPlayerState,
  neighbours: { id: number }[]
): number => {
  const attacker = state.corps.find((corps) => corps.target === player.id && !corps.feint)
  if (attacker) return attacker.owner

  const open = neighbours.filter(({ id }) => isOpenTarget(state, player.id, id))
  const pick = open[Math.floor(tileNoise(player.id, state.tick) * open.length)]
  if (!pick) return -1

  // Wild tribe leaves seats half time
  const isSeat = state.players[pick.id - 1].kind === 'human'

  return isSeat && tileNoise(player.id + 3, state.tick) < 0.5 ? -1 : pick.id
}

/**
 * Commands of tribe take alliance
 * @param {ConcordatState} state - Game
 * @param {number} playerId - Tribe
 * @param {ConcordatTribeMemory} memory - Its ratios
 * @return {ConcordatIntent[]} - Commands
 */

export const tribeMoves = (
  state: ConcordatState,
  playerId: number,
  memory: ConcordatTribeMemory
): ConcordatIntent[] => {
  const player = state.players[playerId - 1]
  const moves: ConcordatIntent[] = state.offers
    .filter((offer) => offer.to === playerId)
    .map((offer) => ({ kind: 'accept', playerId, offer: offer.id }))

  // Too few troops
  if (player.troops < troopCap(player) * memory.trigger) return moves
  if (player.troops * (1 - memory.expand / 100) < troopCap(player) * memory.reserve) return moves

  const view = botViewOf(state, playerId)
  const rival = rivalOf(state, player, view.neighbours)
  const target = rival > 0 ? rival : view.freeContact ? 0 : -1
  if (target < 0) return moves

  // One zone at a time
  if (isPushing(state, playerId, target)) return moves
  const tile = zoneTileOf(state, playerId, target)
  if (tile < 0) return moves

  const push: ConcordatIntent = { kind: 'engage', playerId, target, percent: memory.expand, tile }
  if (!intentRefusal(state, push)) moves.push(push)

  return moves
}
