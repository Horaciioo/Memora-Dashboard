import type { PlayPrefSpec } from '@/declarations/play/shared/prefs'
import { PLAY_CLOCK_PREF } from '@/declarations/play/shared/prefs'

// Baccalaureat display switches
export const BACCALAUREAT_PREFS: PlayPrefSpec[] = [
  PLAY_CLOCK_PREF,
  {
    key: 'spellcheck',
    label: 'Correcteur orthographique',
    hint: 'Souligne les mots que le navigateur ne connaît pas.',
    initial: false,
  },
]
