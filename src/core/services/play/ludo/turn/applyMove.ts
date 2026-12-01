import { ghostsAfter, landOnSquare, seatsAfter } from '@/core/lib/play/ludo'
import type { LudoLine, LudoPlan } from '@/core/lib/play/ludo'
import { merged } from '@/core/services/play/ludo/turn/seats'
import type { LudoRow, LudoTable } from '@/core/services/play/ludo/LudoTable'

/**
 * Lines of a move
 * @param {Object} move - Move
 * @param {string} move.accountId - Player moving
 * @param {LudoPlan} move.plan - Plan
 * @param {number} move.dice - Die face
 * @param {number | null} move.place - Place just won
 * @param {ReturnType<typeof ghostsAfter>} move.ghosts - Phantoms touched
 * @return {LudoLine[]} - Lines
 */

const linesOf = ({
  accountId,
  plan,
  dice,
  place,
  ghosts,
}: {
  accountId: string
  plan: LudoPlan
  dice: number
  place: number | null
  ghosts: ReturnType<typeof ghostsAfter>
}): LudoLine[] => {
  const { pawn, from, to } = plan
  const move: LudoLine = { kind: 'MOVE', accountId, dice, pawn, from, to, effect: ghosts.moveTag }
  const { walk } = ghosts

  return [
    ...(walk && ghosts.isFirst ? [walk] : []),
    move,
    ...(walk && !ghosts.isFirst ? [walk] : []),
    ...plan.captures.map((taken) => ({
      kind: 'CAPTURE' as const,
      accountId,
      pawn: taken.pawn,
      from: taken.from,
      victimId: taken.accountId,
      effect: ghosts.eaten.get(`${taken.accountId}:${taken.pawn}`),
    })),
    ...(plan.isHome ? [{ kind: 'HOME' as const, accountId, pawn }] : []),
    ...(place ? [{ kind: 'FINISH' as const, accountId, to: place }] : []),
    ...ghosts.fades,
  ]
}

/**
 * Move worked out with action square
 * @param {Object} input - Move
 * @param {LudoTable} input.table - Locked board
 * @param {LudoRow[]} input.seats - Seats before the move
 * @param {string} input.moverId - Player moving
 * @param {LudoPlan} input.plan - Move
 * @param {number} input.dice - Die face
 * @return {Object} - Seats afterwards
 */

export const applyMove = ({
  table,
  seats,
  moverId,
  plan,
  dice,
}: {
  table: LudoTable
  seats: LudoRow[]
  moverId: string
  plan: LudoPlan
  dice: number
}) => {
  const { map } = table
  const moved = seatsAfter(seats, { map, moverId, plan, now: table.now })
  const wasDone = Boolean(seats.find((seat) => seat.accountId === moverId)?.finishedAt)
  const place = wasDone ? null : (moved.find((seat) => seat.accountId === moverId)?.place ?? null)

  // Phantoms followed
  const ghosts = ghostsAfter({
    map,
    seats: moved,
    moverId,
    plan,
    count: table.settings.pawns,
  })

  // Action square under the pawn
  const present = ghosts.seats.filter((seat) => table.session.players.includes(seat.accountId))
  const landing = table.settings.rules.chaos
    ? landOnSquare({ map, seats: present, moverId, plan })
    : { seats: present, lines: [] as LudoLine[], malus: null, isDuel: false }

  return {
    seats: merged(ghosts.seats, landing.seats),
    lines: [...linesOf({ accountId: moverId, plan, dice, place, ghosts }), ...landing.lines],
    landing,
  }
}
