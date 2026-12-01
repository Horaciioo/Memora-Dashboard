import type { PlayPrefSpec } from '@/declarations/play/shared/prefs'
// Bomb display switches
export const BOMB_PREFS: PlayPrefSpec[] = [
  {
    key: 'shake',
    label: 'Secousses et éclats',
    hint: 'Le choc sur le joueur touché quand la bombe explose.',
    initial: true,
  },
  {
    key: 'words',
    label: 'Mots des autres',
    hint: 'Le mot en cours et le dernier mot sous chaque joueur.',
    initial: true,
  },
]
