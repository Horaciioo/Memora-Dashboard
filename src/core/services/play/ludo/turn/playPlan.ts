import 'server-only'

import { stepsOf } from '@/core/lib/play/ludo'
import type { LudoPlan } from '@/core/lib/play/ludo'
import type { LudoLine } from '@/core/lib/play/ludo'
import { applyMove } from '@/core/services/play/ludo/turn/applyMove'
import { chaosMs } from '@/core/services/play/ludo/turn/chaos'
import { startDuel } from '@/core/services/play/ludo/turn/duel'
import { passTurn } from '@/core/services/play/ludo/turn/passTurn'
import type { JokerOffer } from '@/core/services/play/ludo/turn/types'
import {
  clockAfter,
  saveSeats,
  storedPending,
  writeLines,
} from '@/core/services/play/ludo/LudoTable'
import type { LudoRow, LudoTable } from '@/core/services/play/ludo/LudoTable'
import type { EngineStep } from '@/types/games/play/engine'

/**
 * Joker holder chooses before malus
 * @param {LudoTable} table - Locked board
 * @param {LudoRow[]} seats - Seats afterwards
 * @param {number} rev - Last revision written
 * @param {JokerOffer} offer - Malus waiting
 * @param {number} extraMs - Beats of effects
 * @return {Promise<EngineStep>} - Step
 */

const offerJoker = async (
  table: LudoTable,
  seats: LudoRow[],
  rev: number,
  offer: JokerOffer,
  extraMs: number
): Promise<EngineStep> => {
  const turnEndsAt = clockAfter(table, offer.steps, extraMs)
  await saveSeats(table, seats)
  await table.tx.ludoGame.update({
    where: { sessionId: table.session.id },
    data: {
      dice: null,
      sixes: table.table.sixes,
      rev,
      turnEndsAt,
      pending: storedPending(offer),
    },
  })

  return { changed: true, finished: false, deadline: turnEndsAt }
}

/**
 * Move one pawn
 * @param {Object} input - Move
 * @param {LudoTable} input.table - Locked board
 * @param {LudoPlan} input.plan - Move
 * @param {number} input.dice - Die face
 * @param {LudoLine[]} [input.before] - Lines of the same gesture
 * @return {Promise<EngineStep>} - Step
 */

export const playPlan = async ({
  table,
  plan,
  dice,
  before = [],
}: {
  table: LudoTable
  plan: LudoPlan
  dice: number
  before?: LudoLine[]
}): Promise<EngineStep> => {
  const moverId = table.table.turnId
  const { sixReplay, captureReplay, homeReplay } = table.settings.rules
  const isBonus =
    (dice === 6 && sixReplay) ||
    (plan.captures.length > 0 && captureReplay) ||
    (plan.isHome && homeReplay)
  const steps = stepsOf(plan)
  const { seats, lines, landing } = applyMove({ table, seats: table.seats, moverId, plan, dice })
  const rev = await writeLines(table, [...before, ...lines])
  const extraMs = chaosMs(landing.lines)

  // Others throw their own die
  if (landing.isDuel)
    return startDuel({ table, seats, rev, move: { pawn: plan.pawn, isBonus, steps }, extraMs })

  if (landing.malus) {
    const offer: JokerOffer = {
      type: 'joker',
      malus: landing.malus,
      pawn: plan.pawn,
      to: plan.to,
      isBonus,
      steps,
    }

    return offerJoker(table, seats, rev, offer, extraMs)
  }

  return passTurn({ table, seats, rev, isBonus, sixes: table.table.sixes, steps, extraMs })
}
