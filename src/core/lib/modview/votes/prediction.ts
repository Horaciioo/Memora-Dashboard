import type { LivePrediction, LivePredictionOutcome } from '@/types/live/modview'
import { SECOND_MS } from '@/utils/constants/time'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'

/**
 * Prediction as Twitch answers it
 * @typedef {Object} HelixPrediction
 */

export interface HelixPrediction {
  id: string
  title: string
  status: 'ACTIVE' | 'LOCKED' | 'RESOLVED' | 'CANCELED'
  prediction_window: number
  created_at: string
  ended_at: string | null
  locked_at: string | null
  winning_outcome_id: string | null
  outcomes: { id: string; title: string; users: number; channel_points: number }[]
}

// Twitch statuses as shown
const STATUSES: Record<HelixPrediction['status'], LivePrediction['status']> = {
  ACTIVE: 'active',
  LOCKED: 'locked',
  RESOLVED: 'resolved',
  CANCELED: 'canceled',
}

/**
 * Prediction worth showing above the chat, a locked one waits for its result
 * @param {HelixPrediction} row - Twitch answer
 * @param {string | null} startedBy - Member who launched it
 * @param {number} now - Current time, milliseconds
 * @return {LivePrediction | null} - Prediction, none once its result is gone
 */

export const toLivePrediction = (
  row: HelixPrediction,
  startedBy: string | null,
  now: number
): LivePrediction | null => {
  const status = STATUSES[row.status]
  if (!status) return null
  if (row.ended_at) {
    const age = now - new Date(row.ended_at).getTime()
    if (age > LIVE_SETTINGS.pollResultSeconds * SECOND_MS) return null
  }

  return {
    id: row.id,
    title: row.title,
    outcomes: row.outcomes.map((outcome) => ({
      id: outcome.id,
      title: outcome.title,
      users: outcome.users,
      points: outcome.channel_points,
    })),
    status,
    winnerId: row.winning_outcome_id || null,
    startedBy,
    startedAt: row.created_at,
    locksAt: new Date(
      new Date(row.created_at).getTime() + row.prediction_window * SECOND_MS
    ).toISOString(),
  }
}

/**
 * Whether a prediction still waits for its end
 * @param {LivePrediction | null | undefined} prediction - Prediction
 * @return {boolean} - Open
 */

export const isPredictionOpen = (prediction: LivePrediction | null | undefined): boolean =>
  prediction?.status === 'active' || prediction?.status === 'locked'

/**
 * Return ratio of one outcome, as Twitch writes it
 * @param {LivePredictionOutcome} outcome - Outcome
 * @param {number} total - Points of the prediction
 * @return {number | null} - Points paid per point, none while nobody bet on it
 */

export const returnRatio = (outcome: LivePredictionOutcome, total: number): number | null =>
  outcome.points === 0 ? null : total / outcome.points
