import 'server-only'

import { prisma } from '@/core/lib/db'
import { logger } from '@/core/lib/logger'
import { signalPlay } from '@/core/lib/play/visuals/signal'
import { clearSessionTimers, scheduleDeadline, timerKey } from '@/core/lib/play/room/timers'
import { PLAY_SETTINGS } from '@/declarations/play'
import { PlayStatuses } from '@/utils/constants/games/play'
import { MINUTE_MS } from '@/utils/constants/time'

// Survives dev hot reloads
const globalForIdle = globalThis as unknown as {
  playActions?: Map<string, number>
  playTouches?: Map<string, number>
  playSweptAt?: number
}

// Last action per running game
const lastActions = (globalForIdle.playActions ??= new Map())

// Last database touch per game
const lastTouches = (globalForIdle.playTouches ??= new Map())

// Database touch & sweep spacing
const TOUCH_MS = MINUTE_MS

/**
 * Stop a running game
 * @param {string} sessionId - Game
 * @return {Promise<void>} - Stopped
 */

export const abandonRunning = async (sessionId: string): Promise<void> => {
  clearSessionTimers(sessionId)
  forgetIdle(sessionId)

  // Only a running game stops
  const { count } = await prisma.playSession.updateMany({
    where: { id: sessionId, status: PlayStatuses.Running },
    data: { status: PlayStatuses.Abandoned },
  })
  if (!count) return

  // Tournament stops with it
  const session = await prisma.playSession.findUnique({
    where: { id: sessionId },
    select: { tournamentId: true },
  })
  if (session?.tournamentId) {
    await prisma.playTournament.update({
      where: { id: session.tournamentId },
      data: { status: PlayStatuses.Abandoned },
    })
  }
  await signalPlay(sessionId, true)
}

/**
 * Forget a game's idle clock
 * @param {string} sessionId - Game
 * @return {void}
 */

export const forgetIdle = (sessionId: string): void => {
  lastActions.delete(sessionId)
  lastTouches.delete(sessionId)
}

/**
 * Wake once at the idle limit
 * @param {string} sessionId - Game
 * @param {number} at - Due time
 * @return {void}
 */

const armIdle = (sessionId: string, at: number): void =>
  scheduleDeadline(timerKey('idle', sessionId), new Date(at), async () => {
    const due = (lastActions.get(sessionId) ?? 0) + PLAY_SETTINGS.idle.gameMinutes * MINUTE_MS
    if (due > Date.now()) return armIdle(sessionId, due)

    await abandonRunning(sessionId)
  })

/**
 * Record a player action
 * @param {string} sessionId - Game
 * @return {void}
 */

export const noteAction = (sessionId: string): void => {
  const now = Date.now()
  const isFirst = !lastActions.has(sessionId)
  lastActions.set(sessionId, now)

  // One timer per game
  if (isFirst) armIdle(sessionId, now + PLAY_SETTINGS.idle.gameMinutes * MINUTE_MS)
  // Persist at most once a minute
  if (now - (lastTouches.get(sessionId) ?? 0) >= TOUCH_MS) {
    lastTouches.set(sessionId, now)
    void prisma.playSession
      .update({ where: { id: sessionId }, data: { updatedAt: new Date() } })
      .catch((error: unknown) => logger.warn('[play] touch failed', error))
  }
}

/**
 * Stop running games silent past limit
 * @return {Promise<void>} - Swept
 */

export const sweepIdleGames = async (): Promise<void> => {
  const now = Date.now()
  if (now - (globalForIdle.playSweptAt ?? 0) < TOUCH_MS) return
  globalForIdle.playSweptAt = now

  const stale = await prisma.playSession.findMany({
    where: {
      status: PlayStatuses.Running,
      updatedAt: { lt: new Date(now - PLAY_SETTINGS.idle.gameMinutes * MINUTE_MS) },
    },
    select: { id: true },
  })
  for (const { id } of stale) await abandonRunning(id)
}
