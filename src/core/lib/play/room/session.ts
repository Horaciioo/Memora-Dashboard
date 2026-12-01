import type { Prisma } from '@prisma/client'

import type { EngineSession } from '@/types/games/play/engine'
import { PLAY_OPEN_STATUSES } from '@/utils/constants/games/play'
import type { PlayGameName } from '@/utils/constants/games/play'

/**
 * Game with its seats and players
 * @type {Prisma.PlaySessionInclude}
 */

export const SESSION_INCLUDE = {
  seats: {
    orderBy: { joinedAt: 'asc' },
    include: {
      account: { select: { id: true, displayName: true, avatarUrl: true, botKind: true } },
    },
  },
  tournament: true,
  rematch: {
    select: {
      id: true,
      status: true,
      hostId: true,
      // Who was called and who sat down since
      invites: {
        where: { inviteeId: { not: null } },
        select: { id: true, inviteeId: true, answeredAt: true },
      },
      seats: { select: { accountId: true, leftAt: true, kickedAt: true } },
    },
  },
} as const satisfies Prisma.PlaySessionInclude

export type LoadedSession = Prisma.PlaySessionGetPayload<{ include: typeof SESSION_INCLUDE }>

export type LoadedSeat = LoadedSession['seats'][number]

/**
 * Seat still held
 * @param {{ leftAt: Date | null, kickedAt: Date | null }} seat - Seat
 * @return {boolean} - Present
 */

export const isPresent = (seat: { leftAt: Date | null; kickedAt: Date | null }): boolean =>
  !seat.leftAt && !seat.kickedAt

/**
 * Engine view of a game
 * @param {LoadedSession} session - Game
 * @return {EngineSession} - Engine input
 */

export const toEngineSession = (session: LoadedSession): EngineSession => ({
  id: session.id,
  hostId: session.hostId,
  settings: session.settings,
  players: session.seats.filter(isPresent).map((seat) => seat.accountId),
})

/**
 * Seat still held in an open game
 * @param {string} accountId - Player
 * @param {PlayGameName} [game] - Only this game
 * @return {Prisma.PlaySeatWhereInput} - Filter
 */

export const openSeatOf = (accountId: string, game?: PlayGameName) =>
  ({
    accountId,
    leftAt: null,
    kickedAt: null,
    session: { status: { in: [...PLAY_OPEN_STATUSES] }, ...(game && { game }) },
  }) satisfies Prisma.PlaySeatWhereInput
