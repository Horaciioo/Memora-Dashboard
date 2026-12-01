import 'server-only'

import { toLivePoll } from '@/core/lib/modview/votes/poll'
import { readLatestPoll } from '@/core/lib/platforms/twitch/helix'
import { createVoteFollow } from '@/core/services/lives/votes/liveVoteFollow'
import { TWITCH_POLL_SCOPE } from '@/declarations/platforms/twitch'

export const livePoll = createVoteFollow({
  scope: TWITCH_POLL_SCOPE,
  read: readLatestPoll,
  toView: toLivePoll,
  toEvent: (poll) => ({ kind: 'poll', poll }),
})
