import 'server-only'

import { prisma } from '@/core/lib/db'
import { after, openingEnd } from '@/core/lib/play/visuals/clock'
import {
  isBoardOver,
  ludoSettingsOf,
  LUDO_MAP,
  standingScore,
  YARD_STEP,
} from '@/core/lib/play/ludo'
import { saveSeats } from '@/core/services/play/ludo/LudoTable'
import type { LudoRow, LudoTable } from '@/core/services/play/ludo/LudoTable'
import { LUDO_CHAOS } from '@/declarations/play/ludo/chaos'
import { LUDO_SETTINGS } from '@/declarations/play/ludo/settings'
import type { EngineSession, EngineStep } from '@/types/games/play/engine'

/**
 * Deal the colours
 * @param {EngineSession} session - Game
 * @return {Promise<EngineStep>} - Step
 */

export const openBoard = async (session: EngineSession): Promise<EngineStep> => {
  const settings = ludoSettingsOf(session.settings)
  const order = session.players.toSorted(() => Math.random() - 0.5)
  const corners = LUDO_MAP.seating[order.length] ?? LUDO_MAP.seating[LUDO_MAP.corners]
  const startsAt = openingEnd(new Date(), LUDO_SETTINGS.countdownSeconds)
  const turnEndsAt = after(startsAt, settings.turnSeconds)

  await prisma.$transaction([
    prisma.ludoPlayer.createMany({
      data: order.map((accountId, index) => ({
        sessionId: session.id,
        accountId,
        corner: corners[index],
        pawns: Array.from({ length: settings.pawns }, () => YARD_STEP),
        joker: settings.rules.chaos ? LUDO_CHAOS.jokers : 0,
      })),
    }),
    prisma.ludoGame.create({
      data: { sessionId: session.id, turnId: order[0], startsAt, turnEndsAt },
    }),
  ])

  return { changed: true, finished: false, deadline: turnEndsAt }
}

/**
 * Game over for the ending picked
 * @param {LudoTable} table - Locked board
 * @param {LudoRow[]} seats - Seats afterwards
 * @return {boolean} - Over
 */

export const isOver = ({ session, settings }: LudoTable, seats: LudoRow[]): boolean =>
  isBoardOver({ seats, players: session.players, ending: settings.ending })

/**
 * Places & scores written on the seats
 * @param {LudoTable} table - Locked board
 * @param {LudoRow[]} seats - Seats afterwards
 * @return {Promise<EngineStep>} - Finished step
 */

export const closeBoard = async (table: LudoTable, seats: LudoRow[]): Promise<EngineStep> => {
  await saveSeats(table, seats)
  for (const seat of seats) {
    await table.tx.playSeat.update({
      where: {
        sessionId_accountId: { sessionId: table.session.id, accountId: seat.accountId },
      },
      data: { score: standingScore(table.map, seat, LUDO_SETTINGS.maxPlayers) },
    })
  }

  return { changed: true, finished: true, deadline: null }
}
