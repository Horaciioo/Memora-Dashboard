import 'server-only'

import { Prisma } from '@prisma/client'

import { autoMove, faceOf, isOnlyChoice, legalMoves, otherFaceOf } from '@/core/lib/play/ludo'
import type { LudoLine } from '@/core/lib/play/ludo'
import { passTurn } from '@/core/services/play/ludo/turn/passTurn'
import { playPlan } from '@/core/services/play/ludo/turn/playPlan'
import {
  boardOf,
  clockAfter,
  saveSeats,
  storedPending,
  writeLines,
} from '@/core/services/play/ludo/LudoTable'
import type { LudoTable } from '@/core/services/play/ludo/LudoTable'
import { LUDO_CHAOS } from '@/declarations/play/ludo/chaos'
import { LUDO_SETTINGS } from '@/declarations/play/ludo/settings'
import type { EngineStep } from '@/types/games/play/engine'

/**
 * Pawn choice left to the player
 * @param {LudoTable} table - Locked board
 * @param {number} dice - Die face kept
 * @param {number} sixes - Sixes in a row
 * @param {LudoLine[]} before - Lines of the same gesture
 * @return {Promise<EngineStep>} - Step
 */

const awaitPawn = async (
  table: LudoTable,
  dice: number,
  sixes: number,
  before: LudoLine[]
): Promise<EngineStep> => {
  const rev = await writeLines(table, before)
  const turnEndsAt = clockAfter(table, 0)
  await saveSeats(table, table.seats)
  await table.tx.ludoGame.update({
    where: { sessionId: table.session.id },
    data: { dice, sixes, rev, turnEndsAt, pending: Prisma.DbNull },
  })

  return { changed: true, finished: false, deadline: turnEndsAt }
}

/**
 * Die settled & move at once
 * @param {LudoTable} table - Locked board
 * @param {number} dice - Die face kept
 * @param {LudoLine[]} before - Lines of the same gesture
 * @param {boolean} [isAuto] - Clock ran out
 * @return {Promise<EngineStep>} - Step
 */

const settleRoll = async (
  table: LudoTable,
  dice: number,
  before: LudoLine[],
  isAuto = false
): Promise<EngineStep> => {
  const accountId = table.table.turnId
  const sixes = dice === 6 ? table.table.sixes + 1 : 0
  const { settings, seats } = table

  // Third six loses turn
  if (settings.rules.threeSixes && sixes >= LUDO_SETTINGS.maxSixes) {
    const rev = await writeLines(table, [...before, { kind: 'PENALTY', accountId, dice }])

    return passTurn({ table, seats, rev, isBonus: false, sixes: 0 })
  }

  const plans = legalMoves(boardOf(table), accountId, dice, settings)
  const rolled = { ...table, table: { ...table.table, sixes } }
  if (!plans.length) {
    const rev = await writeLines(table, before)

    return passTurn({
      table: rolled,
      seats,
      rev,
      isBonus: dice === 6 && settings.rules.sixReplay,
      sixes,
    })
  }
  if (isAuto || isOnlyChoice(plans))
    return playPlan({ table: rolled, plan: autoMove(plans, table.map)!, dice, before })

  // Several pawns can go
  return awaitPawn(table, dice, sixes, before)
}

/**
 * One kept die of double throw
 * @param {LudoTable} table - Locked board
 * @param {[number, number]} dice - Both faces
 * @param {number} index - Face kept
 * @param {LudoLine[]} before - Lines of the same gesture
 * @param {boolean} [isAuto] - Clock ran out
 * @return {Promise<EngineStep>} - Step
 */

export const keepDie = (
  table: LudoTable,
  dice: [number, number],
  index: number,
  before: LudoLine[] = [],
  isAuto = false
): Promise<EngineStep> => {
  const pick: LudoLine = {
    kind: 'PICK',
    accountId: table.table.turnId,
    dice: dice[index],
    from: dice[1 - index],
    value: index,
  }

  return settleRoll(table, dice[index], [...before, pick], isAuto)
}

/**
 * Two dice on the table
 * @param {LudoTable} table - Locked board
 * @param {[number, number]} dice - Both faces
 * @param {LudoLine[]} lines - Lines of the throw
 * @return {Promise<EngineStep>} - Step
 */

const offerPick = async (
  table: LudoTable,
  dice: [number, number],
  lines: LudoLine[]
): Promise<EngineStep> => {
  const rev = await writeLines(table, lines)
  const turnEndsAt = clockAfter(table, 0, LUDO_CHAOS.effectMs)
  await saveSeats(table, table.seats)
  await table.tx.ludoGame.update({
    where: { sessionId: table.session.id },
    data: { rev, turnEndsAt, pending: storedPending({ type: 'pick', dice }) },
  })

  return { changed: true, finished: false, deadline: turnEndsAt }
}

/**
 * Roll for the player on turn
 * @param {LudoTable} table - Locked board
 * @param {Object} [options] - Roll
 * @param {boolean} [options.isAuto] - Clock ran out
 * @return {Promise<EngineStep>} - Step
 */

export const rollFor = async (table: LudoTable, { isAuto = false } = {}): Promise<EngineStep> => {
  const accountId = table.table.turnId
  const me = table.seats.find((seat) => seat.accountId === accountId)!
  const { effects } = me

  // Boost & double spent by throw
  const spent = {
    ...table,
    seats: table.seats.map((seat) =>
      seat.id === me.id
        ? { ...seat, effects: { ...effects, boost: undefined, double: undefined } }
        : seat
    ),
  }
  const first = faceOf(effects)
  const before: LudoLine[] = [
    ...(isAuto ? [{ kind: 'SKIP' as const, accountId }] : []),
    { kind: 'ROLL', accountId, dice: first },
  ]
  if (!effects.double) return settleRoll(spent, first, before, isAuto)

  const second = otherFaceOf(effects, first)
  const lines: LudoLine[] = [...before, { kind: 'DOUBLE', accountId, dice: second }]
  const both: [number, number] = [first, second]
  if (isAuto) return keepDie(spent, both, first >= second ? 0 : 1, lines, true)

  return offerPick(spent, both, lines)
}
