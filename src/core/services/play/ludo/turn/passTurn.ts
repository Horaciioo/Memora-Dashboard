import 'server-only'

import { Prisma } from '@prisma/client'

import { tickEffects } from '@/core/lib/play/ludo'
import type { LudoFrenzyWait, LudoLine } from '@/core/lib/play/ludo'
import { closeBoard, isOver } from '@/core/services/play/ludo/turn/lifecycle'
import { upcomingOf } from '@/core/services/play/ludo/turn/seats'
import {
  clockAfter,
  racing,
  saveSeats,
  storedPending,
  writeLines,
} from '@/core/services/play/ludo/LudoTable'
import type { LudoRow, LudoTable } from '@/core/services/play/ludo/LudoTable'
import { LUDO_CHAOS } from '@/declarations/play/ludo/chaos'
import type { EngineStep } from '@/types/games/play/engine'

/**
 * Timed effects done & next colour
 * @param {LudoTable} table - Locked board
 * @param {LudoRow[]} seats - Seats afterwards
 * @param {LudoRow[]} active - Colours racing
 * @param {boolean} keeps - Same player again
 * @return {Object} - Handover
 */

const handOver = (table: LudoTable, seats: LudoRow[], active: LudoRow[], keeps: boolean) => {
  const { turnId } = table.table
  if (keeps) return { seats, lines: [] as LudoLine[], nextId: turnId }

  // Timed effects of the player done
  const current = seats.find((seat) => seat.accountId === turnId)
  let working = seats
  let lines: LudoLine[] = []
  if (current && table.settings.rules.chaos) {
    const ticked = tickEffects(current, table.settings.pawns)
    lines = ticked.lines
    working = working.map((seat) =>
      seat.id === current.id ? { ...seat, effects: ticked.effects } : seat
    )
  }
  const upcoming = upcomingOf({ active, seats: working, current, fallback: turnId })

  return {
    seats: upcoming.seats,
    lines: [...lines, ...upcoming.lines],
    nextId: upcoming.nextId,
  }
}

/**
 * Storm opening the turn
 * @param {LudoTable} table - Locked board
 * @param {LudoRow[]} active - Colours racing
 * @param {boolean} isAllowed - Storm may open
 * @return {Prisma.InputJsonValue | typeof Prisma.DbNull} - Pending to store
 */

const stormPending = (table: LudoTable, active: LudoRow[], isAllowed: boolean) => {
  // Colours sometimes throw dice together
  const isStorm =
    isAllowed &&
    table.settings.rules.chaos &&
    active.length > 1 &&
    Math.random() < LUDO_CHAOS.frenzyChance
  const storm: LudoFrenzyWait = {
    type: 'frenzy',
    waiting: active.map((seat) => seat.accountId),
    rolls: {},
  }

  return isStorm ? storedPending(storm) : Prisma.DbNull
}

/**
 * Hand the die on
 * @param {Object} input - Turn change
 * @param {LudoTable} input.table - Locked board
 * @param {LudoRow[]} input.seats - Seats afterwards
 * @param {number} input.rev - Last revision
 * @param {boolean} input.isBonus - Same player again
 * @param {number} input.sixes - Sixes in a row kept
 * @param {number} [input.steps] - Squares walked
 * @param {number} [input.extraMs] - Beats of effects
 * @param {boolean} [input.isStormAllowed] - Storm of dice opens turn
 * @return {Promise<EngineStep>} - Step
 */

export const passTurn = async ({
  table,
  seats,
  rev,
  isBonus,
  sixes,
  steps = 0,
  extraMs = 0,
  isStormAllowed = true,
}: {
  table: LudoTable
  seats: LudoRow[]
  rev: number
  isBonus: boolean
  sixes: number
  steps?: number
  extraMs?: number
  isStormAllowed?: boolean
}): Promise<EngineStep> => {
  if (isOver(table, seats)) return closeBoard(table, seats)

  // Bonus only for player still racing
  const active = racing(table, seats)
  const keeps = isBonus && active.some((seat) => seat.accountId === table.table.turnId)
  const next = handOver(table, seats, active, keeps)

  // Everything written
  const last = await writeLines(table, next.lines, rev)
  await saveSeats(table, next.seats)
  const stalls = next.lines.filter((line) => line.kind === 'STALL').length
  const turnEndsAt = clockAfter(table, steps, extraMs + stalls * LUDO_CHAOS.effectMs)
  await table.tx.ludoGame.update({
    where: { sessionId: table.session.id },
    data: {
      turnId: next.nextId,
      dice: null,
      sixes: keeps ? sixes : 0,
      rev: last,
      turnEndsAt,
      pending: stormPending(table, active, !keeps && isStormAllowed),
    },
  })

  return { changed: true, finished: false, deadline: turnEndsAt }
}
