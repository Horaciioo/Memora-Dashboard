/**
 * Bounds of a Twitch prediction
 * @type {Record<string, number>}
 */

export const PREDICTION_LIMITS = {
  titleLength: 45,
  outcomeLength: 25,
  minOutcomes: 2,
  maxOutcomes: 10,
  minSeconds: 30,
  maxSeconds: 1800,
} as const

/**
 * Submission periods offered, in seconds
 * @type {readonly number[]}
 */

export const PREDICTION_DURATIONS: readonly number[] = [30, 60, 120, 300, 600, 900, 1800]
