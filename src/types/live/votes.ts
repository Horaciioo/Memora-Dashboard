/**
 * One answer of a poll
 * @typedef {Object} LivePollChoice
 */

export interface LivePollChoice {
  id: string
  title: string
  votes: number
}

/**
 * Poll shown above the chat
 * @typedef {Object} LivePoll
 * @property {string | null} startedBy - Member who launched it, none from Twitch
 */

export interface LivePoll {
  id: string
  title: string
  choices: LivePollChoice[]
  status: 'active' | 'ended'
  startedBy: string | null
  startedAt: string
  endsAt: string
}

/**
 * One outcome of a prediction
 * @typedef {Object} LivePredictionOutcome
 */

export interface LivePredictionOutcome {
  id: string
  title: string
  users: number
  points: number
}

/**
 * Prediction shown above the chat
 * @typedef {Object} LivePrediction
 * @property {string | null} startedBy - Member who launched it, none from Twitch
 * @property {string | null} winnerId - Paid outcome
 */

export interface LivePrediction {
  id: string
  title: string
  outcomes: LivePredictionOutcome[]
  status: 'active' | 'locked' | 'resolved' | 'canceled'
  winnerId: string | null
  startedBy: string | null
  startedAt: string
  // Moment submissions close
  locksAt: string
}
