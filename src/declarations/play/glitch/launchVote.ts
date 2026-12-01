import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import type { PlayVoteSettings } from '@/declarations/play/shared/votes'
import { GLITCH_SETTINGS } from '@/declarations/play/glitch/settings'
import { countStep, voteCountsOf } from '@/declarations/play/voteCounts'
import { ROUNDS_COPY } from '@/declarations/play/shared/votes'

// Glitch launch vote steps
export const GLITCH_VOTE_STEPS: PlayVoteStepSpec[] = [
  countStep(
    'rounds',
    voteCountsOf('glitch', 'rounds', [3, 5, 8]),
    GLITCH_SETTINGS.rounds.initial,
    ROUNDS_COPY
  ),
  countStep(
    'differences',
    voteCountsOf('glitch', 'differences', [1, 3, 5, 8]),
    GLITCH_SETTINGS.differences.initial,
    {
      title: 'Différences',
      lead: 'Combien de différences à trouver par image ?',
      label: (count) => (count > 1 ? `${count} différences` : '1 différence'),
      hint: (count) => (count > 1 ? `${count} différences cachées.` : 'Une seule, bien cachée.'),
    }
  ),
]

// Glitch launch vote settings
export const GLITCH_VOTE_SETTINGS: PlayVoteSettings = (chosen) => ({
  rounds: Number(chosen.rounds),
  differences: Number(chosen.differences),
})
