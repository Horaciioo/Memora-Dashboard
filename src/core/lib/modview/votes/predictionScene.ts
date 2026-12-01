import type { LivePrediction } from '@/types/live/votes'
import type { ModViewIntent } from '@/types/live/modview'
import { SECOND_MS } from '@/utils/constants/time'

// Twitch end statuses as shown
const ENDS = { LOCKED: 'locked', RESOLVED: 'resolved', CANCELED: 'canceled' } as const

/**
 * Prediction after a gesture played without Twitch
 * @param {LivePrediction | null | undefined} current - Prediction shown
 * @param {ModViewIntent} intent - Prediction gesture
 * @param {{ name: string, id: string }} actor - Who plays it
 * @return {LivePrediction | null} - Prediction
 */

export const playPrediction = (
  current: LivePrediction | null | undefined,
  intent: Extract<ModViewIntent, { kind: 'prediction' | 'predictionEnd' }>,
  actor: { name: string; id: string }
): LivePrediction | null => {
  if (intent.kind === 'predictionEnd') {
    return current
      ? { ...current, status: ENDS[intent.status], winnerId: intent.winnerId ?? null }
      : null
  }

  const now = Date.now()

  return {
    id: actor.id,
    title: intent.title,
    outcomes: intent.outcomes.map((title, index) => ({
      id: `${actor.id}-${index}`,
      title,
      users: 0,
      points: 0,
    })),
    status: 'active',
    winnerId: null,
    startedBy: actor.name,
    startedAt: new Date(now).toISOString(),
    locksAt: new Date(now + intent.seconds * SECOND_MS).toISOString(),
  }
}
