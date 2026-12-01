import 'server-only'

import { duelRecoil, rollDie } from '@/core/lib/play/ludo'
import type { LudoLine } from '@/core/lib/play/ludo'
import { chaosMs } from '@/core/services/play/ludo/turn/chaos'
import { passTurn } from '@/core/services/play/ludo/turn/passTurn'
import { merged } from '@/core/services/play/ludo/turn/seats'
import { keepWaiting, throwRound } from '@/core/services/play/ludo/turn/throws'
import type { DuelWait } from '@/core/services/play/ludo/turn/types'
import {
  clockAfter,
  racing,
  saveSeats,
  storedPending,
  writeLines,
} from '@/core/services/play/ludo/LudoTable'
import type { LudoRow, LudoTable } from '@/core/services/play/ludo/LudoTable'
import type { EngineStep } from '@/types/games/play/engine'

/**
 * Duel opened others throw own dice
 * @param {Object} input - Duel
 * @param {LudoTable} input.table - Locked board
 * @param {LudoRow[]} input.seats - Seats afterwards
 * @param {number} input.rev - Last revision written
 * @param {Pick<DuelWait, 'pawn' | 'isBonus' | 'steps'>} input.move - Move the duel interrupts
 * @param {number} input.extraMs - Beats of effects
 * @return {Promise<EngineStep>} - Step
 */

export const startDuel = async ({
  table,
  seats,
  rev,
  move,
  extraMs,
}: {
  table: LudoTable
  seats: LudoRow[]
  rev: number
  move: Pick<DuelWait, 'pawn' | 'isBonus' | 'steps'>
  extraMs: number
}): Promise<EngineStep> => {
  const moverId = table.table.turnId
  const waiting = racing(table, seats)
    .map((seat) => seat.accountId)
    .filter((accountId) => accountId !== moverId)
  if (!waiting.length)
    return passTurn({
      table,
      seats,
      rev,
      isBonus: move.isBonus,
      sixes: table.table.sixes,
      steps: move.steps,
      extraMs,
    })

  const pending: DuelWait = { type: 'duel', ...move, waiting, rolls: {} }
  const turnEndsAt = clockAfter(table, move.steps, extraMs)
  await saveSeats(table, seats)
  await table.tx.ludoGame.update({
    where: { sessionId: table.session.id },
    data: { dice: null, rev, turnEndsAt, pending: storedPending(pending) },
  })

  return { changed: true, finished: false, deadline: turnEndsAt }
}

/**
 * Faces thrown in a duel
 * @param {LudoTable} table - Locked board
 * @param {DuelWait} duel - Duel waiting
 * @param {string[]} throwers - Players throwing now
 * @return {Promise<EngineStep>} - Step
 */

export const throwDuel = async (
  table: LudoTable,
  duel: DuelWait,
  throwers: string[]
): Promise<EngineStep> => {
  const { rolls, waiting, lines } = throwRound(duel, throwers, () => ({ dice: rollDie() }))

  // Still some to throw faces wait
  if (waiting.length) return keepWaiting(table, lines, { ...duel, waiting, rolls })

  // Everyone threw best pushes trigger back
  const present = table.seats.filter((seat) => table.session.players.includes(seat.accountId))
  const outcome = duelRecoil({
    map: table.map,
    seats: present,
    moverId: table.table.turnId,
    pawn: duel.pawn,
    rolls: Object.entries(rolls).map(([accountId, dice]) => ({ accountId, dice })),
  })
  const all: LudoLine[] = [...lines, ...outcome.lines]
  const rev = await writeLines(table, all)

  return passTurn({
    table,
    seats: merged(table.seats, outcome.seats),
    rev,
    isBonus: duel.isBonus,
    sixes: table.table.sixes,
    steps: duel.steps,
    extraMs: chaosMs(all),
  })
}
