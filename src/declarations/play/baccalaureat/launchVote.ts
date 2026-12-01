import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import type { PlayVoteSettings } from '@/declarations/play/shared/votes'
import { BAC_MODES } from '@/declarations/play/baccalaureat/modes'

// Baccalaureat launch vote steps
export const BACCALAUREAT_VOTE_STEPS: PlayVoteStepSpec[] = [
  {
    key: 'mode',
    title: 'Mode',
    lead: 'Partie normale ou mode éclair ?',
    choices: BAC_MODES,
  },
  {
    key: 'rounds',
    title: 'Manches',
    lead: 'Combien de manches ?',
    choices: [3, 5, 8].map((count) => ({
      key: String(count),
      label: `${count} manches`,
      hint: `${count} lettres tirées au sort, une par manche.`,
    })),
  },
]

// Baccalaureat launch vote settings
export const BACCALAUREAT_VOTE_SETTINGS: PlayVoteSettings = (chosen) => ({
  flash: chosen.mode === 'flash',
  rounds: Number(chosen.rounds),
})
