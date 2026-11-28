import { LUDO_LAYOUT, LUDO_SEATING, LUDO_VIEWER_CORNER } from '@/declarations/play/ludo/board'
import type { LudoCell } from '@/declarations/play/ludo/board'

/**
 * A board a game is played on
 * @typedef {Object} LudoMap
 */

export interface LudoMap {
  // Colours on the board
  corners: number
  // Cells per side of the drawing
  size: number
  // Squares of one corner's quarter, and around the board
  quarter: number
  length: number
  // Steps on the track before the lane, and the step of a pawn at home
  lap: number
  goal: number
  // Star square after each start
  starOffset: number
  // Track square centres
  track: readonly LudoCell[]
  // First corner's lane, yard spots and home pile, cell units
  lane: readonly LudoCell[]
  yardSpots: readonly LudoCell[]
  goalSpot: LudoCell
  // Corners dealt for each table size, and the one the viewer is turned to
  seating: Record<number, readonly number[]>
  viewerCorner: number
  // Squares nobody is taken on
  safe: ReadonlySet<number>
}

/**
 * Cell turned a quarter clockwise, whole cells
 * @param {LudoCell} cell - Grid cell
 * @param {number} quarters - Quarter turns
 * @return {LudoCell} - Turned cell
 */

const turnCell = ([row, column]: LudoCell, quarters: number): LudoCell => {
  const turns = ((quarters % 4) + 4) % 4
  let cell: LudoCell = [row, column]
  for (let index = 0; index < turns; index += 1) cell = [cell[1], LUDO_LAYOUT.size - 1 - cell[0]]

  return cell
}

/**
 * Squares nobody is taken on, starts and stars
 * @param {number} corners - Colours
 * @param {number} quarter - Squares per quarter
 * @param {number} starOffset - Star square after a start
 * @return {Set<number>} - Squares
 */

const safeOf = (corners: number, quarter: number, starOffset: number): Set<number> =>
  new Set(
    Array.from({ length: corners }, (_, corner) => [
      corner * quarter,
      corner * quarter + starOffset,
    ]).flat()
  )

/**
 * Classic cross, four corners on an eleven cell grid
 * @return {LudoMap} - Map
 */

const crossMap = (): LudoMap => {
  const corners = 4
  const quarter = LUDO_LAYOUT.quarter.length
  const length = corners * quarter
  const lap = length - 1
  const centred = ([row, column]: LudoCell): LudoCell => [row + 0.5, column + 0.5]

  return {
    corners,
    size: LUDO_LAYOUT.size,
    quarter,
    length,
    lap,
    goal: lap + LUDO_LAYOUT.lane.length,
    starOffset: LUDO_LAYOUT.starOffset,
    track: Array.from({ length: corners }, (_, corner) =>
      LUDO_LAYOUT.quarter.map((cell) => centred(turnCell(cell, corner)))
    ).flat(),
    lane: LUDO_LAYOUT.lane.map(centred),
    yardSpots: LUDO_LAYOUT.yardSpots,
    goalSpot: LUDO_LAYOUT.goalSpot,
    seating: LUDO_SEATING,
    viewerCorner: LUDO_VIEWER_CORNER,
    safe: safeOf(corners, quarter, LUDO_LAYOUT.starOffset),
  }
}

/**
 * The board
 * @type {LudoMap}
 */

export const LUDO_MAP: LudoMap = crossMap()
