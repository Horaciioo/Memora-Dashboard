import 'server-only'

import { IDLE_STEP } from '@/core/engines/play/steps'
import { autoMove, legalMoves, pendingOf } from '@/core/lib/play/ludo'
import type { LudoLine } from '@/core/lib/play/ludo'
import { throwDuel } from '@/core/services/play/ludo/turn/duel'
import { resolveOffer } from '@/core/services/play/ludo/turn/joker'
import { closeBoard, isOver } from '@/core/services/play/ludo/turn/lifecycle'
import { passTurn } from '@/core/services/play/ludo/turn/passTurn'
import { playPlan } from '@/core/services/play/ludo/turn/playPlan'
import { keepDie, rollFor } from '@/core/services/play/ludo/turn/roll'
import { throwStorm } from '@/core/services/play/ludo/turn/storm'
import { boardOf, racing, withTable } from '@/core/services/play/ludo/LudoTable'
import type { LudoTable } from '@/core/services/play/ludo/LudoTable'
import type { EngineSession, EngineStep } from '@/types/games/play/engine'

/**
 * Turn handed on without a move
 * @param {LudoTable} table - Locked board
 * @return {Promise<EngineStep>} - Step
 */

const skipTurn = (table: LudoTable): Promise<EngineStep> =>
  passTurn({ table, seats: table.seats, rev: table.table.rev, isBonus: false, sixes: 0 })

/**
 * Clock out on a waiting choice
 * @param {LudoTable} table - Locked board
 * @return {Promise<EngineStep> | null} - Step
 */

const settlePending = (table: LudoTable): Promise<EngineStep> | null => {
  const pending = pendingOf(table.table.pending)

  // Clock out no joker
  if (pending?.type === 'joker') return resolveOffer(table, pending, false)
  if (pending?.type === 'duel') return throwDuel(table, pending, pending.waiting)
  if (pending?.type === 'frenzy') return throwStorm(table, pending, pending.waiting)
  if (pending?.type !== 'pick') return null

  const skip: LudoLine = { kind: 'SKIP', accountId: table.table.turnId }

  return keepDie(table, pending.dice, pending.dice[0] >= pending.dice[1] ? 0 : 1, [skip], true)
}

/**
 * Play overdue board turns
 * @param {EngineSession} session - Game
 * @return {Promise<EngineStep>} - Step
 */

export const settleBoard = (session: EngineSession): Promise<EngineStep> =>
  withTable(session, async (table) => {
    const { turnId, dice, turnEndsAt } = table.table
    if (isOver(table, table.seats)) return closeBoard(table, table.seats)

    // Turn player walked away or home
    if (!racing(table, table.seats).some((seat) => seat.accountId === turnId))
      return skipTurn(table)
    if (table.now < turnEndsAt) return { ...IDLE_STEP, deadline: turnEndsAt }

    const settled = settlePending(table)
    if (settled) return settled

    // Clock ran out
    if (dice === null) return rollFor(table, { isAuto: true })
    const plan = autoMove(legalMoves(boardOf(table), turnId, dice, table.settings), table.map)
    if (!plan) return skipTurn(table)

    return playPlan({ table, plan, dice, before: [{ kind: 'SKIP', accountId: turnId }] })
  })
