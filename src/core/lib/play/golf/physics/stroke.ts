import type { GolfBallInput, GolfEffect } from '@/core/lib/play/golf/types'
import { GOLF_SETTINGS } from '@/declarations/play/golf/settings'

/**
 * Ball as both the server and the screens know it
 * @typedef {Object} GolfStrokeBall
 */

export interface GolfStrokeBall {
  accountId: string
  x: number
  z: number
  strokes: number
  isDone: boolean
  // Server ms it stops
  restsAt: number
  effects: GolfEffect[]
  // Powers in hand
  hand: string[]
}

/**
 * Balls a stroke can meet: the one hit, then those at rest on the course
 * @param {GolfStrokeBall[]} balls - Present balls
 * @param {string} shooterId - Player hitting
 * @param {number} at - Server ms
 * @param {number} handRoom - Hand size, none without orbs
 * @return {GolfBallInput[]} - Simulation balls
 */

export const strokeBalls = (
  balls: GolfStrokeBall[],
  shooterId: string,
  at: number,
  handRoom: number
): GolfBallInput[] =>
  balls
    .filter(
      (ball) =>
        ball.accountId === shooterId || (ball.strokes > 0 && !ball.isDone && ball.restsAt <= at)
    )
    .map((ball) => ({
      id: ball.accountId,
      x: ball.x,
      z: ball.z,
      effects: ball.effects,
      canPick: ball.hand.length < handRoom,
    }))

/**
 * Server ms a stroke is played at: the screen's own instant, so both replay the same
 * moving obstacles, kept within the network delay allowed
 * @param {unknown} asked - Instant sent by the screen
 * @param {number} now - Server ms
 * @param {number} restsAt - Server ms the ball stopped
 * @return {number} - Server ms
 */

export const strokeAt = (asked: unknown, now: number, restsAt: number): number => {
  if (typeof asked !== 'number' || !Number.isFinite(asked)) return now
  const earliest = Math.max(now - GOLF_SETTINGS.shotLagMs, restsAt)

  return Math.min(now, Math.max(asked, earliest))
}
