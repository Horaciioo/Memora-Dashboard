import { PLAY_LOADING, PLAY_SESSION_LOAD } from '@/declarations/play/endgame/loading'
import { SECOND_MS } from '@/utils/constants/time'

// Seconds board takes to reach players
const COUNTDOWN_LEAD_SECONDS = 0.6

/**
 * Moment past a delay
 * @param {Date} from - Start
 * @param {number} seconds - Delay
 * @return {Date} - Later moment
 */

export const after = (from: Date, seconds: number): Date =>
  new Date(from.getTime() + seconds * SECOND_MS)

/**
 * Moment a countdown ends
 * @param {Date} from - Start
 * @param {number} seconds - Numbers counted
 * @return {Date} - End of the count
 */

export const countdownEnd = (from: Date, seconds: number): Date =>
  after(from, seconds + COUNTDOWN_LEAD_SECONDS)

// Shortest load & the squares leaving
const { curtain } = PLAY_LOADING
const LOADING_LEAD_SECONDS =
  (PLAY_SESSION_LOAD.minMs + 2 * curtain.waveMs + curtain.popMs + curtain.exitPadMs) / SECOND_MS

/**
 * First count ends after loading
 * @param {Date} from - Start
 * @param {number} seconds - Numbers counted
 * @return {Date} - End of the count
 */

export const openingEnd = (from: Date, seconds: number): Date =>
  after(countdownEnd(from, seconds), LOADING_LEAD_SECONDS)
