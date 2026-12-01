import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import type { PlayVoteSettings } from '@/declarations/play/shared/votes'
import { LUDO_RULE_COPY, LUDO_SETUP_COPY } from '@/declarations/play/ludo/copy'
import { LudoEndings, LUDO_SETTINGS } from '@/declarations/play/ludo/settings'
import type { LudoExitRule } from '@/declarations/play/ludo/settings'

// Ludo launch vote steps
export const LUDO_VOTE_STEPS: PlayVoteStepSpec[] = [
  {
    key: 'ending',
    title: 'Fin de partie',
    lead: 'Jusqu’où on joue ?',
    choices: [
      {
        key: LudoEndings.First,
        label: 'Premier arrivé',
        hint: 'Le premier qui rentre tous ses pions gagne.',
        icon: 'playCrown',
      },
      {
        key: LudoEndings.Podium,
        label: 'Jusqu’au podium',
        hint: 'On joue jusqu’à la dernière place.',
        icon: 'playTrophy',
      },
    ],
  },
  {
    key: 'pawns',
    title: 'Pions',
    lead: 'Combien de pions chacun ?',
    choices: [2, 3, 4].map((count) => ({
      key: String(count),
      label: `${count} pions`,
      hint: count < 4 ? 'Moins de pions, une partie plus courte.' : 'La partie complète.',
    })),
  },
  {
    key: 'exit',
    title: LUDO_SETUP_COPY.exit,
    lead: LUDO_SETUP_COPY.exitHint,
    initial: LUDO_SETTINGS.exit,
    choices: (Object.keys(LUDO_SETTINGS.exits) as LudoExitRule[]).map((rule) => ({
      key: rule,
      label: LUDO_SETUP_COPY[rule],
      hint: LUDO_SETUP_COPY.exitHint,
    })),
  },
  {
    key: 'mode',
    title: 'Mode',
    lead: 'Quel mode de jeu ?',
    choices: [
      {
        key: 'normal',
        label: 'Normal',
        hint: 'Aucune case action, les règles habituelles.',
        icon: 'playRules',
      },
      {
        key: 'chaos',
        label: LUDO_RULE_COPY.chaos.label,
        hint: LUDO_RULE_COPY.chaos.hint,
        icon: 'playFlame',
      },
    ],
  },
]

// Ludo launch vote settings
export const LUDO_VOTE_SETTINGS: PlayVoteSettings = (chosen) => ({
  ending: chosen.ending,
  pawns: Number(chosen.pawns),
  exit: chosen.exit,
  rules: { chaos: chosen.mode === 'chaos' },
})
