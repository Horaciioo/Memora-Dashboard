import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import type { PlayVoteSettings } from '@/declarations/play/shared/votes'
import { JUMBLE_LEVEL_COPY } from '@/declarations/play/jumble/copy'
import { JUMBLE_SETTINGS } from '@/declarations/play/jumble/settings'
import type { JumbleLevel } from '@/declarations/play/jumble/settings'
import { countStep, voteCountsOf } from '@/declarations/play/voteCounts'
import { onOff, ROUNDS_COPY } from '@/declarations/play/shared/votes'
import { JUMBLE_LEVEL_ICONS } from '@/declarations/play/jumble/levelIcons'

// Jumble launch vote steps
export const JUMBLE_VOTE_STEPS: PlayVoteStepSpec[] = [
  {
    key: 'difficulty',
    title: 'Difficulté',
    lead: 'Des mots courts ou des mots à rallonge ?',
    initial: JUMBLE_SETTINGS.difficulty,
    choices: (Object.keys(JUMBLE_SETTINGS.difficulties) as JumbleLevel[]).map((level) => ({
      key: level,
      label: JUMBLE_LEVEL_COPY[level],
      hint: `Des mots de ${JUMBLE_SETTINGS.difficulties[level].min} à ${JUMBLE_SETTINGS.difficulties[level].max} lettres.`,
      icon: JUMBLE_LEVEL_ICONS[level],
    })),
  },
  countStep(
    'rounds',
    voteCountsOf('jumble', 'rounds', [5, 10, 15, 20]),
    JUMBLE_SETTINGS.rounds.initial,
    ROUNDS_COPY
  ),
  {
    key: 'hint',
    title: 'Indices',
    lead: 'Avec un coup de pouce à mi-chemin ?',
    choices: onOff(
      {
        label: 'Avec indices',
        hint: 'La première lettre se dévoile à mi-chemin.',
        icon: 'playStar',
      },
      { label: 'Sans indices', hint: 'Aucun coup de pouce.', icon: 'playCancel' }
    ),
  },
]

// Jumble launch vote settings
export const JUMBLE_VOTE_SETTINGS: PlayVoteSettings = (chosen) => ({
  difficulty: chosen.difficulty,
  rounds: Number(chosen.rounds),
  hasHint: chosen.hint === 'on',
})
