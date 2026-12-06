import 'server-only'

import { after } from '@/core/lib/play/visuals/clock'
import {
  applyMysteryReveal,
  canReveal,
  canSeal,
  drawCards,
  raceOf,
  revealSealed,
  sealedOf,
  sealPending,
  secureRandom,
} from '@/core/lib/play/stopgo'
import type { StopGoHandCard } from '@/core/lib/play/stopgo'
import { passTurn } from '@/core/services/play/stopgo/StopGoFlowService'
import { refuse, requireTurn } from '@/core/services/play/stopgo/StopGoGuards'
import { keepPiles, releaseCard } from '@/core/services/play/stopgo/StopGoHand'
import {
  movedStep,
  racing,
  saveCars,
  saveSeat,
  seatOf,
  withTable,
  writeMoves,
} from '@/core/services/play/stopgo/StopGoTable'
import type { StopGoLockedTable } from '@/core/services/play/stopgo/StopGoTable'
import { StopGoRefusals } from '@/declarations/play/stopgo/refusals'
import { STOPGO_SETTINGS } from '@/declarations/play/stopgo/settings'
import type { EngineSession, EngineStep } from '@/types/games/play/engine'
import { StopGoMoveKinds } from '@/utils/constants/games/stopgo'

/**
 * Play Mystery draw offer cards
 * @param {StopGoLockedTable} table - Table
 * @param {string} accountId - Player on turn
 * @param {StopGoHandCard} card - Mystery draw from the hand
 * @param {string[]} targets - One opponent
 * @return {Promise<EngineStep>} - Step
 */

export const openMystery = async (
  table: StopGoLockedTable,
  accountId: string,
  card: StopGoHandCard,
  targets: string[]
): Promise<EngineStep> => {
  const { game } = table
  const [targetId] = targets
  const verdict = canSeal(sealedOf(seatOf(table, targetId)?.sealed))
  if (verdict) refuse(verdict)

  // Top of the pile
  const found = drawCards(
    { pile: game.drawPile, discard: game.discard, reshuffles: game.reshuffles },
    STOPGO_SETTINGS.mysteryChoices,
    STOPGO_SETTINGS.reshuffles,
    secureRandom
  )
  if (!found.cards.length) refuse(StopGoRefusals.PileEmpty)
  await keepPiles(table, accountId, found.piles)
  await releaseCard(table, accountId, card)
  const offered = found.cards.map((entry) => ({ ...entry, isPicking: true }))
  await saveSeat(table, accountId, { hand: [...seatOf(table, accountId)!.hand, ...offered] })
  game.pending = sealPending(targetId)
  game.pendingEndsAt = after(table.now, STOPGO_SETTINGS.goodDrawSeconds)

  return { changed: true, finished: false, deadline: game.pendingEndsAt }
}

/**
 * Seal chosen card on target
 * @param {StopGoLockedTable} table - Table
 * @param {string} targetId - Opponent
 * @param {string} [keepId] - Chosen card
 * @return {Promise<EngineStep>} - Step after the turn passed
 */

export const resolveSeal = async (
  table: StopGoLockedTable,
  targetId: string,
  keepId?: string
): Promise<EngineStep> => {
  const { game } = table
  const accountId = game.turnId
  const seat = seatOf(table, accountId)!
  const offered = seat.hand.filter((entry) => entry.isPicking)
  const chosen = offered.find((entry) => entry.id === keepId) ?? offered[0]
  const rest = offered.filter((entry) => entry !== chosen).map(({ id, key }) => ({ id, key }))

  // Others go under the pile
  game.drawPile = [...rest, ...game.drawPile]
  game.pending = null
  game.pendingEndsAt = null
  await saveSeat(table, accountId, { hand: seat.hand.filter((entry) => !entry.isPicking) })
  const held = sealedOf(seatOf(table, targetId)?.sealed)
  const sealed = { id: chosen.id, key: chosen.key }
  await saveSeat(table, targetId, {
    sealed: [...held, { card: sealed, fromId: accountId, at: table.now.toISOString() }],
  })

  // Log line carries no card
  return passTurn(table, accountId, [
    { kind: StopGoMoveKinds.Mystery, accountId, targetIds: [targetId] },
  ])
}

/**
 * Pay turn sealed card normal
 * @param {EngineSession} session - Game
 * @param {string} accountId - Player on turn
 * @param {Record<string, unknown>} raw - Body with turnNo
 * @return {Promise<EngineStep>} - Step
 */

export const revealMystery = (
  session: EngineSession,
  accountId: string,
  raw: Record<string, unknown>
): Promise<EngineStep> =>
  withTable(session, async (table) => {
    requireTurn(table, accountId, raw)
    const seat = seatOf(table, accountId)!
    const sealed = sealedOf(seat.sealed)
    const verdict = canReveal(sealed)
    if (verdict) refuse(verdict)

    // Distance paid
    const race = raceOf(racing(table), table.settings.target)
    const next = applyMysteryReveal(race, accountId)
    const paid = seat.km - next.cars[accountId].km
    await saveCars(table, race, next)
    await saveSeat(table, accountId, revealSealed(seat.hand, sealed))
    await writeMoves(table, [{ kind: StopGoMoveKinds.Reveal, accountId, value: paid }])

    return movedStep(table)
  })
