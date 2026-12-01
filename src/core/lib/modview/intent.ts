import { POLL_LIMITS } from '@/declarations/modview/votes/polls'
import { PREDICTION_LIMITS } from '@/declarations/modview/votes/predictions'
import { CHAT_MODES } from '@/declarations/modview/registries'
import type { ChatModeName } from '@/types/live/chat'
import type { ModViewIntent } from '@/types/live/modview'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'

/**
 * Read a bounded string
 * @param {unknown} value - Raw value
 * @param {boolean} [required] - Must not be empty
 * @return {string | null} - Text
 */

const textOf = (value: unknown, required = true): string | null => {
  if (typeof value !== 'string') return required ? null : ''
  const trimmed = value.trim().slice(0, LIVE_SETTINGS.gestureTextMax)

  return required && trimmed.length === 0 ? null : trimmed
}

/**
 * Read bounded answers of a vote
 * @param {unknown} value - Raw list
 * @param {number} length - Longest answer
 * @return {string[]} - Filled answers
 */

const answersOf = (value: unknown, length: number): string[] =>
  Array.isArray(value) ? value.flatMap((entry) => textOf(entry)?.slice(0, length) ?? []) : []

/**
 * Whether a vote's size and time fit Twitch
 * @param {number} count - Answers
 * @param {number} seconds - Time open
 * @param {Object} bounds - Twitch bounds
 * @return {boolean} - Fits
 */

const fitsVote = (
  count: number,
  seconds: number,
  bounds: { min: number; max: number; minSeconds: number; maxSeconds: number }
): boolean =>
  count >= bounds.min &&
  count <= bounds.max &&
  Number.isInteger(seconds) &&
  seconds >= bounds.minSeconds &&
  seconds <= bounds.maxSeconds

/**
 * Read a prediction sent by the browser
 * @param {Record<string, unknown>} raw - Body
 * @return {ModViewIntent | null} - Prediction
 */

const readPrediction = (raw: Record<string, unknown>): ModViewIntent | null => {
  const title = textOf(raw.title)?.slice(0, PREDICTION_LIMITS.titleLength)
  const seconds = Number(raw.seconds)
  const outcomes = answersOf(raw.outcomes, PREDICTION_LIMITS.outcomeLength)
  const fits = fitsVote(outcomes.length, seconds, {
    ...PREDICTION_LIMITS,
    min: PREDICTION_LIMITS.minOutcomes,
    max: PREDICTION_LIMITS.maxOutcomes,
  })

  return title && fits ? { kind: 'prediction', title, outcomes, seconds } : null
}

/**
 * Read the end of a prediction
 * @param {Record<string, unknown>} raw - Body
 * @return {ModViewIntent | null} - End
 */

const readPredictionEnd = (raw: Record<string, unknown>): ModViewIntent | null => {
  const predictionId = textOf(raw.predictionId)
  const status = (['LOCKED', 'RESOLVED', 'CANCELED'] as const).find((s) => s === raw.status)
  if (!predictionId || !status) return null
  if (status !== 'RESOLVED') return { kind: 'predictionEnd', predictionId, status }

  const winnerId = textOf(raw.winnerId)
  return winnerId ? { kind: 'predictionEnd', predictionId, status, winnerId } : null
}

/**
 * Read a poll sent by the browser
 * @param {Record<string, unknown>} raw - Body
 * @return {ModViewIntent | null} - Poll
 */

const readPoll = (raw: Record<string, unknown>): ModViewIntent | null => {
  const title = textOf(raw.title)?.slice(0, POLL_LIMITS.titleLength)
  const seconds = Number(raw.seconds)
  const choices = answersOf(raw.choices, POLL_LIMITS.choiceLength)
  const fits = fitsVote(choices.length, seconds, {
    ...POLL_LIMITS,
    min: POLL_LIMITS.minChoices,
    max: POLL_LIMITS.maxChoices,
  })
  if (!title || !fits) return null

  const points = Number(raw.points)
  const hasPoints =
    Number.isInteger(points) && points >= POLL_LIMITS.minPoints && points <= POLL_LIMITS.maxPoints

  return { kind: 'poll', title, choices, seconds, ...(hasPoints ? { points } : {}) }
}

/**
 * Read a gesture sent by the browser
 * @param {Record<string, unknown>} raw - Body
 * @return {ModViewIntent | null} - Gesture
 */

export const readIntent = (raw: Record<string, unknown>): ModViewIntent | null => {
  const chatterId = textOf(raw.chatterId)

  switch (raw.kind) {
    case 'delete': {
      const messageId = textOf(raw.messageId)
      return messageId && chatterId ? { kind: 'delete', messageId, chatterId } : null
    }
    case 'warn': {
      const reason = textOf(raw.reason)
      const messageId = textOf(raw.messageId, false)
      return chatterId && reason
        ? {
            kind: 'warn',
            chatterId,
            reason,
            ...(messageId ? { messageId } : {}),
            ...(messageId && raw.deleteMessage === true ? { deleteMessage: true } : {}),
          }
        : null
    }
    case 'timeout': {
      const seconds = Number(raw.seconds)
      return chatterId && Number.isInteger(seconds) && seconds > 0
        ? { kind: 'timeout', chatterId, seconds, reason: textOf(raw.reason, false) || null }
        : null
    }
    case 'ban':
      return chatterId
        ? { kind: 'ban', chatterId, reason: textOf(raw.reason, false) || null }
        : null
    case 'unban':
      return chatterId ? { kind: 'unban', chatterId } : null
    case 'automod': {
      const heldId = textOf(raw.heldId)
      return heldId && typeof raw.approve === 'boolean'
        ? { kind: 'automod', heldId, approve: raw.approve }
        : null
    }
    case 'unbanRequest': {
      const requestId = textOf(raw.requestId)
      return requestId && typeof raw.approve === 'boolean'
        ? { kind: 'unbanRequest', requestId, approve: raw.approve }
        : null
    }
    case 'mode': {
      const mode = String(raw.mode)
      if (!CHAT_MODES.has(mode) || typeof raw.enabled !== 'boolean') return null
      const seconds = raw.seconds === undefined ? undefined : Number(raw.seconds)

      return {
        kind: 'mode',
        mode: mode as ChatModeName,
        enabled: raw.enabled,
        ...(seconds !== undefined && Number.isInteger(seconds) ? { seconds } : {}),
      }
    }
    case 'term': {
      const term = textOf(raw.term)
      const list = raw.list === 'allowed' ? 'allowed' : raw.list === 'blocked' ? 'blocked' : null
      return term && list && typeof raw.remove === 'boolean'
        ? { kind: 'term', list, term, remove: raw.remove }
        : null
    }
    case 'say': {
      const text = textOf(raw.text)
      const replyToId = textOf(raw.replyToId, false)
      return text ? { kind: 'say', text, ...(replyToId ? { replyToId } : {}) } : null
    }
    case 'pin': {
      const messageId = textOf(raw.messageId)
      const seconds = raw.seconds === undefined ? undefined : Number(raw.seconds)
      return messageId
        ? {
            kind: 'pin',
            messageId,
            ...(seconds !== undefined && Number.isInteger(seconds) ? { seconds } : {}),
          }
        : null
    }
    case 'unpin': {
      const messageId = textOf(raw.messageId)
      return messageId ? { kind: 'unpin', messageId } : null
    }
    case 'poll':
      return readPoll(raw)
    case 'pollEnd': {
      const pollId = textOf(raw.pollId)
      return pollId
        ? { kind: 'pollEnd', pollId, ...(raw.archive === true ? { archive: true } : {}) }
        : null
    }
    case 'prediction':
      return readPrediction(raw)
    case 'predictionEnd':
      return readPredictionEnd(raw)
    default:
      return null
  }
}
