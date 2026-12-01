import 'server-only'

import { toLivePrediction } from '@/core/lib/modview/votes/prediction'
import { readLatestPrediction } from '@/core/lib/platforms/twitch/helix'
import { createVoteFollow } from '@/core/services/lives/votes/liveVoteFollow'
import { TWITCH_PREDICTION_SCOPE } from '@/declarations/platforms/twitch'

export const livePrediction = createVoteFollow({
  scope: TWITCH_PREDICTION_SCOPE,
  read: readLatestPrediction,
  toView: toLivePrediction,
  toEvent: (prediction) => ({ kind: 'prediction', prediction }),
})
