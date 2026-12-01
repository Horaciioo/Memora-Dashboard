import 'server-only'

import { conflict } from '@/core/lib/errors'
import { legalMoves, pendingOf } from '@/core/lib/play/ludo'
import { readBodyInteger } from '@/core/lib/play/words/parse'
import { throwDuel } from '@/core/services/play/ludo/turn/duel'
import { resolveOffer } from '@/core/services/play/ludo/turn/joker'
import { playPlan } from '@/core/services/play/ludo/turn/playPlan'
import { keepDie, rollFor } from '@/core/services/play/ludo/turn/roll'
import { throwStorm } from '@/core/services/play/ludo/turn/storm'
import { boardOf, withTable } from '@/core/services/play/ludo/LudoTable'
import type { LudoTable } from '@/core/services/play/ludo/LudoTable'
import { PLAY_ERRORS } from '@/declarations/play/copy'
import type { EngineSession, EngineStep } from '@/types/games/play/engine'

/**
 * Board open to player on turn
 * @param {LudoTable} table - Locked board
 * @param {string} accountId - Player
 * @return {void}
 */

const requireTurn = ({ table, now }: LudoTable, accountId: string): void => {
  if (table.turnId !== accountId || now < table.startsAt) throw conflict(PLAY_ERRORS.notYourTurn)
}

/**
 * Throw the die
 * @param {EngineSession} session - Game
 * @param {string} accountId - Player
 * @return {Promise<EngineStep>} - Step
 */

export const rollDice = (session: EngineSession, accountId: string): Promise<EngineStep> =>
  withTable(session, (table) => {
    requireTurn(table, accountId)
    if (table.table.dice !== null) throw conflict(PLAY_ERRORS.alreadyRolled)
    if (table.table.pending) throw conflict(PLAY_ERRORS.noChoice)

    return rollFor(table)
  })

/**
 * Move pawn picked with die
 * @param {EngineSession} session - Game
 * @param {string} accountId - Player
 * @param {Record<string, unknown>} raw - Body with the pawn
 * @return {Promise<EngineStep>} - Step
 */

export const movePawn = (
  session: EngineSession,
  accountId: string,
  raw: Record<string, unknown>
): Promise<EngineStep> =>
  withTable(session, (table) => {
    requireTurn(table, accountId)
    const dice = table.table.dice
    if (dice === null) throw conflict(PLAY_ERRORS.rollFirst)

    const pawn = readBodyInteger(raw, 'pawn')
    const plan = legalMoves(boardOf(table), accountId, dice, table.settings).find(
      (entry) => entry.pawn === pawn
    )
    if (!plan) throw conflict(PLAY_ERRORS.badPawn)

    return playPlan({ table, plan, dice })
  })

/**
 * Keep one die of double throw
 * @param {EngineSession} session - Game
 * @param {string} accountId - Player
 * @param {Record<string, unknown>} raw - Body with the die
 * @return {Promise<EngineStep>} - Step
 */

export const pickDie = (
  session: EngineSession,
  accountId: string,
  raw: Record<string, unknown>
): Promise<EngineStep> =>
  withTable(session, (table) => {
    requireTurn(table, accountId)
    const pending = pendingOf(table.table.pending)
    if (pending?.type !== 'pick') throw conflict(PLAY_ERRORS.noChoice)

    return keepDie(table, pending.dice, readBodyInteger(raw, 'die') === 1 ? 1 : 0)
  })

/**
 * Play the joker against a malus
 * @param {EngineSession} session - Game
 * @param {string} accountId - Player
 * @param {Record<string, unknown>} raw - Body with the answer
 * @return {Promise<EngineStep>} - Step
 */

export const answerJoker = (
  session: EngineSession,
  accountId: string,
  raw: Record<string, unknown>
): Promise<EngineStep> =>
  withTable(session, (table) => {
    requireTurn(table, accountId)
    const pending = pendingOf(table.table.pending)
    if (pending?.type !== 'joker') throw conflict(PLAY_ERRORS.noChoice)

    return resolveOffer(table, pending, raw.use === true)
  })

/**
 * Throw the die of a duel
 * @param {EngineSession} session - Game
 * @param {string} accountId - Player
 * @return {Promise<EngineStep>} - Step
 */

export const rollDuel = (session: EngineSession, accountId: string): Promise<EngineStep> =>
  withTable(session, (table) => {
    const pending = pendingOf(table.table.pending)
    if (pending?.type !== 'duel' || !pending.waiting.includes(accountId))
      throw conflict(PLAY_ERRORS.noChoice)

    return throwDuel(table, pending, [accountId])
  })

/**
 * Throw the die of a storm
 * @param {EngineSession} session - Game
 * @param {string} accountId - Player
 * @return {Promise<EngineStep>} - Step
 */

export const rollStorm = (session: EngineSession, accountId: string): Promise<EngineStep> =>
  withTable(session, (table) => {
    const pending = pendingOf(table.table.pending)
    if (pending?.type !== 'frenzy' || !pending.waiting.includes(accountId))
      throw conflict(PLAY_ERRORS.noChoice)

    return throwStorm(table, pending, [accountId])
  })
