import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import type { PlayVoteSettings } from '@/declarations/play/shared/votes'
import { SUSPENS_SETTINGS } from '@/declarations/play/suspens/settings'
import { countStep, voteCountsOf } from '@/declarations/play/voteCounts'

// Suspens launch vote steps
export const SUSPENS_VOTE_STEPS: PlayVoteStepSpec[] = [
  countStep('laps', voteCountsOf('suspens', 'laps', [1, 2, 3]), SUSPENS_SETTINGS.laps.initial, {
    title: 'Tours de table',
    lead: 'Combien de fois chacun choisit un mot ?',
    label: (count) => (count > 1 ? `${count} tours` : '1 tour'),
    hint: (count) => `Chacun est meneur ${count > 1 ? `${count} fois` : 'une fois'}.`,
  }),
  countStep(
    'errors',
    voteCountsOf('suspens', 'errors', [6, 8, 10]),
    SUSPENS_SETTINGS.errors.initial,
    {
      title: 'Erreurs permises',
      lead: 'Combien d’erreurs avant la potence ?',
      label: (count) => `${count} erreurs`,
      hint: (count) =>
        count === SUSPENS_SETTINGS.errors.min
          ? 'Le jeu classique, la potence est déjà dressée.'
          : `La potence se construit en ${count} traits.`,
    }
  ),
]

// Suspens launch vote settings
export const SUSPENS_VOTE_SETTINGS: PlayVoteSettings = (chosen) => ({
  laps: Number(chosen.laps),
  errors: Number(chosen.errors),
})
