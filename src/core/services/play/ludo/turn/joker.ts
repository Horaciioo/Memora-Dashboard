import 'server-only'

import { applyMalus } from '@/core/lib/play/ludo'
import type { LudoLine } from '@/core/lib/play/ludo'
import { chaosMs } from '@/core/services/play/ludo/turn/chaos'
import { startDuel } from '@/core/services/play/ludo/turn/duel'
import { passTurn } from '@/core/services/play/ludo/turn/passTurn'
import { merged } from '@/core/services/play/ludo/turn/seats'
import type { JokerOffer } from '@/core/services/play/ludo/turn/types'
import { writeLines } from '@/core/services/play/ludo/LudoTable'
import type { LudoRow, LudoTable } from '@/core/services/play/ludo/LudoTable'
import type { EngineStep } from '@/types/games/play/engine'

interface Outcome {
  seats: LudoRow[]
  lines: LudoLine[]
}

/**
 * Joker spent against the malus
 * @param {LudoTable} table - Locked board
 * @param {JokerOffer} offer - Malus waiting
 * @return {Outcome} - Seats & lines
 */

const spendJoker = (table: LudoTable, offer: JokerOffer): Outcome => {
  const moverId = table.table.turnId

  return {
    seats: table.seats.map((seat) =>
      seat.accountId === moverId ? { ...seat, joker: Math.max(0, seat.joker - 1) } : seat
    ),
    lines: [
      { kind: 'JOKER', accountId: moverId, effect: offer.malus, pawn: offer.pawn, to: offer.to },
    ],
  }
}

/**
 * Malus taken by the player
 * @param {LudoTable} table - Locked board
 * @param {Exclude<JokerOffer['malus'], 'duel'>} malus - Malus hitting
 * @param {number} pawn - Pawn that landed
 * @return {Outcome} - Seats & lines
 */

const takeMalus = (
  table: LudoTable,
  malus: Exclude<JokerOffer['malus'], 'duel'>,
  pawn: number
): Outcome => {
  const present = table.seats.filter((seat) => table.session.players.includes(seat.accountId))
  const hit = applyMalus(malus, {
    map: table.map,
    seats: present,
    moverId: table.table.turnId,
    pawn,
    random: Math.random,
  })

  return { seats: merged(table.seats, hit.seats), lines: hit.lines }
}

/**
 * Joker played or declined
 * @param {LudoTable} table - Locked board
 * @param {JokerOffer} offer - Malus waiting
 * @param {boolean} isUsed - Joker played
 * @return {Promise<EngineStep>} - Step
 */

export const resolveOffer = async (
  table: LudoTable,
  offer: JokerOffer,
  isUsed: boolean
): Promise<EngineStep> => {
  if (!isUsed && offer.malus === 'duel') {
    const rev = await writeLines(table, [])

    return startDuel({
      table,
      seats: table.seats,
      rev,
      move: { pawn: offer.pawn, isBonus: offer.isBonus, steps: offer.steps },
      extraMs: 0,
    })
  }

  const { seats, lines } = isUsed
    ? spendJoker(table, offer)
    : takeMalus(table, offer.malus as Exclude<JokerOffer['malus'], 'duel'>, offer.pawn)
  const rev = await writeLines(table, lines)

  return passTurn({
    table,
    seats,
    rev,
    isBonus: offer.isBonus,
    sixes: table.table.sixes,
    steps: offer.steps,
    extraMs: chaosMs(lines),
  })
}
