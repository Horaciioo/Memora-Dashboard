import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import type { PlayVoteSettings } from '@/declarations/play/shared/votes'
import { countStep, voteCountsOf } from '@/declarations/play/voteCounts'
import { CROQUIS_SETTINGS } from '@/declarations/play/croquis/settings'

// Croquis launch vote steps
export const CROQUIS_VOTE_STEPS: PlayVoteStepSpec[] = [
  countStep('laps', voteCountsOf('croquis', 'laps', [1, 2, 3]), CROQUIS_SETTINGS.laps.initial, {
    title: 'Tours de table',
    lead: 'Combien de fois chacun dessine ?',
    label: (count) => (count > 1 ? `${count} tours` : '1 tour'),
    hint: (count) => `Chacun dessine ${count > 1 ? `${count} fois` : 'une fois'}.`,
  }),
]

// Croquis launch vote settings
export const CROQUIS_VOTE_SETTINGS: PlayVoteSettings = (chosen) => ({ laps: Number(chosen.laps) })
