import type { PlayVoteStepSpec } from '@/declarations/play/shared/votes'
import type { PlayVoteSettings } from '@/declarations/play/shared/votes'
import { CONCORDAT_SETTINGS } from '@/declarations/play/concordat/settings'
import {
  CONCORDAT_SPEED_HINTS,
  CONCORDAT_SPEED_LABELS,
  CONCORDAT_STYLE_HINTS,
  CONCORDAT_STYLE_LABELS,
} from '@/declarations/play/concordat/copy'

// Concordat launch vote steps
export const CONCORDAT_VOTE_STEPS: PlayVoteStepSpec[] = [
  {
    key: 'style',
    title: 'Carte',
    lead: 'Quelle forme pour la carte ?',
    initial: CONCORDAT_SETTINGS.initialStyle,
    choices: CONCORDAT_SETTINGS.styles.map((style) => ({
      key: style,
      label: CONCORDAT_STYLE_LABELS[style],
      hint: CONCORDAT_STYLE_HINTS[style],
    })),
  },
  {
    key: 'speed',
    title: 'Vitesse',
    lead: 'À quelle vitesse tourne la partie ?',
    initial: CONCORDAT_SETTINGS.initialSpeed,
    choices: CONCORDAT_SETTINGS.speeds.map((speed) => ({
      key: speed,
      label: CONCORDAT_SPEED_LABELS[speed],
      hint: CONCORDAT_SPEED_HINTS[speed],
    })),
  },
]

// Concordat launch vote settings
export const CONCORDAT_VOTE_SETTINGS: PlayVoteSettings = (chosen) => ({
  style: chosen.style,
  speed: chosen.speed,
})
