import 'server-only'

import { Prisma } from '@prisma/client'

import { autoMove, faceOf, legalMoves, stepsOf } from '@/core/lib/play/ludo'
import type { LudoFrenzyWait, LudoLine } from '@/core/lib/play/ludo'
import { applyMove } from '@/core/services/play/ludo/turn/applyMove'
import { chaosMs } from '@/core/services/play/ludo/turn/chaos'
import { isOver } from '@/core/services/play/ludo/turn/lifecycle'
import { passTurn } from '@/core/services/play/ludo/turn/passTurn'
import { stormOrder } from '@/core/services/play/ludo/turn/seats'
import { keepWaiting, throwRound } from '@/core/services/play/ludo/turn/throws'
import {
  boardOf,
  clockAfter,
  racing,
  saveSeats,
  writeLines,
} from '@/core/services/play/ludo/LudoTable'
import type { LudoRow, LudoTable } from '@/core/services/play/ludo/LudoTable'
import { LUDO_STORM_TAG } from '@/declarations/play/ludo/chaos'
import type { EngineStep } from '@/types/games/play/engine'

/**
 * Best move of one colour's die
 * @param {LudoTable} table - Locked board
 * @param {LudoRow[]} seats - Seats before the move
 * @param {string} accountId - Colour moving
 * @param {number} dice - Die face
 * @return {Object | null} - Move
 */

const stormMove = (table: LudoTable, seats: LudoRow[], accountId: string, dice: number) => {
  const plans = legalMoves(boardOf({ ...table, seats }), accountId, dice, table.settings)
  const plan = autoMove(plans, table.map)
  if (!plan) return null

  const moved = applyMove({ table, seats, moverId: accountId, plan, dice })
  const steps = stepsOf(plan)
  if (!moved.landing.malus) return { seats: moved.seats, lines: moved.lines, steps }

  // Joker played against malus at once
  const jokerLine: LudoLine = {
    kind: 'JOKER',
    accountId,
    effect: moved.landing.malus,
    pawn: plan.pawn,
    to: plan.to,
  }

  return {
    seats: moved.seats.map((seat) =>
      seat.accountId === accountId ? { ...seat, joker: Math.max(0, seat.joker - 1) } : seat
    ),
    lines: [...moved.lines, jokerLine],
    steps,
  }
}

/**
 * Every die plays its best move
 * @param {LudoTable} table - Locked board
 * @param {Record<string, number>} rolls - Face of each colour
 * @param {LudoLine[]} throws - Lines of the dice thrown
 * @return {Promise<EngineStep>} - Step
 */

const playStorm = async (
  table: LudoTable,
  rolls: Record<string, number>,
  throws: LudoLine[]
): Promise<EngineStep> => {
  let seats = table.seats
  const lines: LudoLine[] = [...throws]
  let steps = 0

  for (const { accountId } of stormOrder(table, seats)) {
    const dice = rolls[accountId]
    if (!dice) continue
    const move = stormMove(table, seats, accountId, dice)
    if (!move) continue
    seats = move.seats
    lines.push(...move.lines)
    steps += move.steps
  }
  const rev = await writeLines(table, lines)

  // Someone went home ends game
  const extraMs = chaosMs(lines)
  const isHolderOut = !racing(table, seats).some((seat) => seat.accountId === table.table.turnId)
  if (isOver(table, seats) || isHolderOut)
    return passTurn({
      table,
      seats,
      rev,
      isBonus: false,
      sixes: 0,
      steps,
      extraMs,
      isStormAllowed: false,
    })
  const turnEndsAt = clockAfter(table, steps, extraMs)
  await saveSeats(table, seats)
  await table.tx.ludoGame.update({
    where: { sessionId: table.session.id },
    data: { dice: null, rev, turnEndsAt, pending: Prisma.DbNull },
  })

  return { changed: true, finished: false, deadline: turnEndsAt }
}

/**
 * Dice thrown in a storm
 * @param {LudoTable} table - Locked board
 * @param {LudoFrenzyWait} storm - Storm waiting
 * @param {string[]} throwers - Players throwing now
 * @return {Promise<EngineStep>} - Step
 */

export const throwStorm = async (
  table: LudoTable,
  storm: LudoFrenzyWait,
  throwers: string[]
): Promise<EngineStep> => {
  const { rolls, waiting, lines } = throwRound(storm, throwers, (accountId) => ({
    dice: faceOf(table.seats.find((entry) => entry.accountId === accountId)?.effects ?? {}),
    effect: LUDO_STORM_TAG,
  }))

  // Still some to throw faces wait
  if (waiting.length) return keepWaiting(table, lines, { ...storm, waiting, rolls })

  return playStorm(table, rolls, lines)
}
