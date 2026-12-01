/**
 * Phases of a Suspens round
 * @type {Record<string, string>}
 */

export const SuspensPhases = {
  Pick: 'PICK',
  Play: 'PLAY',
  Reveal: 'REVEAL',
} as const

/**
 * Moves of a Suspens guesser
 * @type {Record<string, string>}
 */

export const SuspensMoves = {
  Letter: 'LETTER',
  Word: 'WORD',
  Timeout: 'TIMEOUT',
} as const
