import { nextTurn } from '@/core/lib/play/ludo'
import type { LudoLine } from '@/core/lib/play/ludo'
import { racing } from '@/core/services/play/ludo/LudoTable'
import type { LudoRow, LudoTable } from '@/core/services/play/ludo/LudoTable'

/**
 * Seats with changed ones swapped
 * @param {LudoRow[]} all - Every seat
 * @param {LudoRow[]} changed - Seats changed
 * @return {LudoRow[]} - Seats afterwards
 */

export const merged = (all: LudoRow[], changed: LudoRow[]): LudoRow[] =>
  all.map((seat) => changed.find((entry) => entry.id === seat.id) ?? seat)

/**
 * Next colour in line
 * @param {Object} input - Turn change
 * @param {LudoRow[]} input.active - Colours racing
 * @param {LudoRow[]} input.seats - Every seat
 * @param {LudoRow | undefined} input.current - Colour that played
 * @param {string} input.fallback - Player kept when nobody else races
 * @return {Object} - Next player
 */

export const upcomingOf = ({
  active,
  seats,
  current,
  fallback,
}: {
  active: LudoRow[]
  seats: LudoRow[]
  current: LudoRow | undefined
  fallback: string
}) => {
  const lines: LudoLine[] = []
  let working = seats
  let nextId = nextTurn(active, current?.corner ?? -1) ?? fallback

  // Stalled colour misses turn once
  for (let guard = 0; guard < active.length; guard += 1) {
    const upcoming = working.find((seat) => seat.accountId === nextId)
    if (!upcoming?.effects.skip) break
    lines.push({ kind: 'STALL', accountId: nextId })
    working = working.map((seat) =>
      seat.id === upcoming.id ? { ...seat, effects: { ...seat.effects, skip: undefined } } : seat
    )
    nextId = nextTurn(active, upcoming.corner) ?? fallback
  }

  return { nextId, seats: working, lines }
}

/**
 * Colours racing in turn order
 * @param {LudoTable} table - Locked board
 * @param {LudoRow[]} seats - Seats now
 * @return {LudoRow[]} - Order of play
 */

export const stormOrder = (table: LudoTable, seats: LudoRow[]): LudoRow[] => {
  const active = racing(table, seats).toSorted((left, right) => left.corner - right.corner)
  const start = Math.max(
    0,
    active.findIndex((seat) => seat.accountId === table.table.turnId)
  )

  return [...active.slice(start), ...active.slice(0, start)]
}
