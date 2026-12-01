import type { CSSProperties } from 'react'

/**
 * Height of stacked lines
 * @param {number} lanes - Lines stacked
 * @param {'bar' | 'period'} lane - Line kind
 * @return {CSSProperties} - Style carrying the height
 */

export const laneHeight = (lanes: number, lane: 'bar' | 'period'): CSSProperties => ({
  height: `calc(${lanes} * var(--calendar-${lane}-lane))`,
})
