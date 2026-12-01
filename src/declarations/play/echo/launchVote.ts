import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import type { PlayVoteSettings } from '@/declarations/play/shared/votes'
import { ECHO_SETTINGS } from '@/declarations/play/echo/settings'
import { countStep, voteCountsOf } from '@/declarations/play/voteCounts'
import { ROUNDS_COPY } from '@/declarations/play/shared/votes'

// Echo launch vote steps
export const ECHO_VOTE_STEPS: PlayVoteStepSpec[] = [
  countStep(
    'rounds',
    voteCountsOf('echo', 'rounds', [3, 5, 8, 12]),
    ECHO_SETTINGS.rounds.initial,
    ROUNDS_COPY
  ),
]

// Echo launch vote settings
export const ECHO_VOTE_SETTINGS: PlayVoteSettings = (chosen) => ({ rounds: Number(chosen.rounds) })
