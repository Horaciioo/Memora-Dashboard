/**
 * Phases of a Stop & Go race
 * @type {Record<string, string>}
 */

export const StopGoPhases = {
  Playing: 'PLAYING',
  Over: 'OVER',
} as const

/**
 * Moves of a Stop & Go race
 * @type {Record<string, string>}
 */

export const StopGoMoveKinds = {
  Distance: 'DISTANCE',
  Green: 'GREEN',
  Attack: 'ATTACK',
  Remedy: 'REMEDY',
  Safety: 'SAFETY',
  Counter: 'COUNTER',
  GoodDraw: 'GOOD_DRAW',
  Mystery: 'MYSTERY',
  Reveal: 'REVEAL',
  Discard: 'DISCARD',
  Timeout: 'TIMEOUT',
  Shuffle: 'SHUFFLE',
  Finish: 'FINISH',
} as const

/**
 * Slug of Stop & Go in urls
 * @type {string}
 */

export const STOPGO_SLUG = 'stop-and-go'
