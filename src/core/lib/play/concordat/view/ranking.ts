import type { ConcordatBoardPlayer } from '@/core/lib/play/concordat/wire/board'
import { ConcordatPowers } from '@/utils/constants/games/concordat'
import { CONCORDAT } from '@/declarations/play/concordat/rules'
import { DATE_LOCALE } from '@/declarations/ui/dates'

/**
 * Nations
 * @param {ConcordatBoardPlayer[]} players - Nations
 * @return {ConcordatBoardPlayer[]} - Best first
 */

export const rankPlayers = (players: ConcordatBoardPlayer[]): ConcordatBoardPlayer[] =>
  players.toSorted(
    (left, right) =>
      Number(right.alive) - Number(left.alive) || right.tiles - left.tiles || left.id - right.id
  )

/**
 * Seats & the best countries
 * @param {ConcordatBoardPlayer[]} players - Nations
 * @param {number} limit - Nations shown at most
 * @return {ConcordatBoardPlayer[]} - Best first
 */

export const featuredPlayers = (
  players: ConcordatBoardPlayer[],
  limit: number
): ConcordatBoardPlayer[] => {
  const ranked = rankPlayers(players)
  const seats = ranked.filter((player) => player.kind === ConcordatPowers.Human)
  const others = ranked
    .filter((player) => player.kind !== ConcordatPowers.Human)
    .slice(0, Math.max(0, limit - seats.length))

  return rankPlayers([...seats, ...others])
}

/**
 * Share of the map as text
 * @param {number} tiles - Tiles held
 * @param {number} land - Land tiles of the map
 * @return {string} - Percent without its sign
 */

export const landShareText = (tiles: number, land: number): string => {
  const share = (tiles / Math.max(1, land)) * 100
  const digits = share < 1 ? 2 : share < 10 ? 1 : 0

  return share.toLocaleString(DATE_LOCALE, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

/**
 * Land tiles of a map
 * @param {Uint8Array} terrain - Terrain layer
 * @param {number} seaId - Sea terrain id
 * @return {number} - Land count
 */

export const landTilesOf = (terrain: Uint8Array, seaId: number): number => {
  let count = 0
  for (const kind of terrain) if (kind !== seaId) count++

  return count
}

/**
 * Troops as shown to players
 * @param {number} value - Sim troops
 * @return {string} - Text such as 25 K
 */

export const troopFigure = (value: number): string => compactFigure(value * CONCORDAT.sim.troopUnit)

/**
 * Big figure in K or M
 * @param {number} value - Figure
 * @return {string} - Text such as 37,5 K
 */

export const compactFigure = (value: number): string => {
  if (value < 1000) return String(Math.round(value))
  if (value >= 1_000_000) {
    const millions = value / 1_000_000

    return `${millions.toLocaleString(DATE_LOCALE, { maximumFractionDigits: 1 })}M`
  }
  const thousands = value / 1000
  const digits = thousands < 100 ? 1 : 0

  return `${thousands.toLocaleString(DATE_LOCALE, { minimumFractionDigits: 0, maximumFractionDigits: digits })}K`
}
