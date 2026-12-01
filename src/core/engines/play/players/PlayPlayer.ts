import { isPresent } from '@/core/lib/play/room/session'
import type { LoadedSession } from '@/core/lib/play/room/session'
import type { PlayPlayer } from '@/types/games/play/lobby'

/**
 * Seated players, bots marked
 * @param {LoadedSession} session - Game
 * @return {PlayPlayer[]} - Players
 */

export const playersOf = (session: LoadedSession): PlayPlayer[] =>
  session.seats
    .filter(isPresent)
    .map((seat) => ({ accountId: seat.accountId, botKind: seat.account.botKind }))
