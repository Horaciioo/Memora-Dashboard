import 'server-only'

import type { TwitchSeat } from '@/core/lib/platforms/twitch/helix'
import { livePoll } from '@/core/services/lives/votes/LivePollService'
import { livePrediction } from '@/core/services/lives/votes/LivePredictionService'
import { MODVIEW_VOTE_COPY } from '@/declarations/modview/copy'
import { TWITCH_POLL_SCOPE, TWITCH_PREDICTION_SCOPE } from '@/declarations/platforms/twitch'
import type { ModViewIntent } from '@/types/live/modview'

/**
 * How a gesture on the channel owner's token runs
 * @typedef {Object} OwnerRun
 */

export interface OwnerRun {
  scope: string
  // Said when the creator has not granted it
  noCreator: string
  show: (liveId: string, seat: TwitchSeat, author: string) => Promise<void>
}

/**
 * Owner run of a gesture
 * @param {ModViewIntent} intent - Gesture
 * @return {OwnerRun | null} - Run, none for a moderator's own gesture
 */

export const ownerRunOf = (intent: ModViewIntent): OwnerRun | null => {
  const poll = { scope: TWITCH_POLL_SCOPE, noCreator: MODVIEW_VOTE_COPY.pollNoCreator }
  const prediction = {
    scope: TWITCH_PREDICTION_SCOPE,
    noCreator: MODVIEW_VOTE_COPY.predictionNoCreator,
  }

  switch (intent.kind) {
    case 'poll':
      return { ...poll, show: livePoll.announce }
    case 'pollEnd':
      return { ...poll, show: (liveId, seat) => livePoll.sync(liveId, seat.broadcasterId) }
    case 'prediction':
      return { ...prediction, show: livePrediction.announce }
    case 'predictionEnd':
      return {
        ...prediction,
        show: (liveId, seat) => livePrediction.sync(liveId, seat.broadcasterId),
      }
    default:
      return null
  }
}
