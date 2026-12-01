import 'server-only'

import { openSeatOf } from '@/core/lib/play/room/session'
import type { Prisma, PrismaClient } from '@prisma/client'

import { prisma } from '@/core/lib/db'
import { conflict, forbidden, notFound } from '@/core/lib/errors'
import { PLAY_ERRORS, PLAY_GAMES } from '@/declarations/play'
import { PLAY_ENGINES } from '@/core/engines/play'
import type { PlayEngine } from '@/core/engines/play'
import { isPresent, SESSION_INCLUDE } from '@/core/lib/play/room/session'
import type { LoadedSeat, LoadedSession } from '@/core/lib/play/room/session'
import { makeJoinCode } from '@/core/lib/play/room/joinCode'
import { isPlayBanned } from '@/core/services/play/progress/ProfileService'
import { PlayVisibilities } from '@/utils/constants/games/play'
import type { PlayGameName } from '@/utils/constants/games/play'

// Client inside or outside a transaction
type PlayClient = PrismaClient | Prisma.TransactionClient

/**
 * Read a game
 * @param {string} id - Game
 * @param {PlayClient} [client] - Database client
 * @return {Promise<LoadedSession>} - Game
 */

export const loadSession = async (
  id: string,
  client: PlayClient = prisma
): Promise<LoadedSession> => {
  const session = await client.playSession.findUnique({ where: { id }, include: SESSION_INCLUDE })
  if (!session) throw notFound(PLAY_ERRORS.sessionMissing)

  return session
}

/**
 * Read a game, holding it until commit
 * @param {Prisma.TransactionClient} tx - Transaction
 * @param {string} id - Game
 * @return {Promise<LoadedSession>} - Game
 */

export const lockSession = async (
  tx: Prisma.TransactionClient,
  id: string
): Promise<LoadedSession> => {
  await holdSession(tx, id)

  return loadSession(id, tx)
}

/**
 * Hold a game row until commit
 * @param {Prisma.TransactionClient} tx - Transaction
 * @param {string} id - Game
 * @return {Promise<void>} - Held
 */

export const holdSession = async (tx: Prisma.TransactionClient, id: string): Promise<void> => {
  await tx.$queryRaw`SELECT id FROM play_sessions WHERE id = ${id} FOR UPDATE`
}

/**
 * Engine of a playable game
 * @param {PlayGameName} game - Game
 * @return {PlayEngine} - Engine
 */

export const engineOf = (game: PlayGameName): PlayEngine => {
  const engine = PLAY_GAMES.get(game).playable ? PLAY_ENGINES[game] : undefined
  if (!engine) throw conflict(PLAY_ERRORS.unplayable)

  return engine
}

/**
 * Seat of a present player
 * @param {LoadedSession} session - Game
 * @param {string} accountId - Player
 * @return {LoadedSeat} - Seat
 */

export const requireSeat = (session: LoadedSession, accountId: string): LoadedSeat => {
  const seat = session.seats.find((entry) => entry.accountId === accountId && isPresent(entry))
  if (!seat) throw forbidden(PLAY_ERRORS.notSeated)

  return seat
}

/**
 * Host only gate
 * @param {LoadedSession} session - Game
 * @param {string} accountId - Player
 * @return {void}
 */

export const requireHost = (session: LoadedSession, accountId: string): void => {
  if (session.hostId !== accountId) throw forbidden(PLAY_ERRORS.notHost)
}

/**
 * Open games a player sits in, latest first
 * @param {string} accountId - Player
 * @param {PlayGameName} [game] - Only this game
 * @param {PlayClient} [client] - Database client
 * @return {Promise<string[]>} - Games
 */

export const openSessionIds = async (
  accountId: string,
  game?: PlayGameName,
  client: PlayClient = prisma
): Promise<string[]> => {
  const seats = await client.playSeat.findMany({
    where: openSeatOf(accountId, game),
    orderBy: { session: { updatedAt: 'desc' } },
    select: { sessionId: true },
  })

  return seats.map((seat) => seat.sessionId)
}

/**
 * Latest open game a player sits in
 * @param {string} accountId - Player
 * @param {PlayGameName} [game] - Only this game
 * @return {Promise<string | null>} - Game
 */

export const currentSessionId = async (
  accountId: string,
  game?: PlayGameName
): Promise<string | null> => (await openSessionIds(accountId, game))[0] ?? null

/**
 * Refuse a banned player
 * @param {Prisma.TransactionClient} tx - Transaction
 * @param {string} accountId - Player
 * @return {Promise<void>} - Throws when banned
 */

export const ensureAllowed = async (
  tx: Prisma.TransactionClient,
  accountId: string
): Promise<void> => {
  if (await isPlayBanned(accountId, tx)) throw forbidden(PLAY_ERRORS.banned)
}

/**
 * Code no game wears yet
 * @param {PlayClient} client - Database client
 * @return {Promise<string>} - Free code
 */

export const freeJoinCode = async (client: PlayClient): Promise<string> => {
  const code = makeJoinCode()
  const taken = await client.playSession.findUnique({
    where: { joinCode: code },
    select: { id: true },
  })

  return taken ? freeJoinCode(client) : code
}

/**
 * New lobby with the same table and settings
 * @param {Prisma.TransactionClient} tx - Transaction
 * @param {LoadedSession} session - Game replayed
 * @param {Prisma.PlaySessionUncheckedCreateInput} link - Tournament or rematch link
 * @param {{ hostId: string }} [only] - Seat this player alone, bots kept
 * @return {Promise<string>} - New game
 */

export const cloneTable = async (
  tx: Prisma.TransactionClient,
  session: LoadedSession,
  link: Pick<
    Prisma.PlaySessionUncheckedCreateInput,
    'tournamentId' | 'tournamentIndex' | 'rematchOfId'
  >,
  only?: { hostId: string }
): Promise<string> => {
  const present = session.seats
    .filter(isPresent)
    .filter((seat) => !only || seat.accountId === only.hostId || seat.account.botKind)
  // A member hosts, never a bot
  const hostId =
    only?.hostId ??
    (present.some((seat) => seat.accountId === session.hostId)
      ? session.hostId
      : (present.find((seat) => !seat.account.botKind)?.accountId ?? session.hostId))

  // A private table stays private, with its own code
  const isPrivate = session.visibility === PlayVisibilities.Private
  const next = await tx.playSession.create({
    data: {
      ...link,
      game: session.game,
      hostId,
      visibility: session.visibility,
      joinCode: isPrivate ? await freeJoinCode(tx) : null,
      settings: session.settings as Prisma.InputJsonValue,
      configuredAt: new Date(),
      seats: { create: present.map((seat) => ({ accountId: seat.accountId, color: seat.color })) },
    },
  })

  return next.id
}
