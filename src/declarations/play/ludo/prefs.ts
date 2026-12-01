import type { PlayPrefSpec } from '@/declarations/play/shared/prefs'
// Ludo display switches
export const LUDO_PREFS: PlayPrefSpec[] = [
  {
    key: 'path',
    label: 'Aperçu du trajet',
    hint: 'Les pas et le pion fantôme avant de jouer un pion.',
    initial: true,
  },
]
