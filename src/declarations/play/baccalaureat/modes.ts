import type { IconName } from '@/declarations/ui/glyphs/icons'

// Bac modes offered
export const BAC_MODES = [
  {
    key: 'normal',
    label: 'Normal',
    hint: 'Les catégories choisies par l’hôte, une durée au choix.',
    icon: 'playLetters' as IconName,
  },
  {
    key: 'flash',
    label: 'Éclair',
    hint: 'Les mêmes catégories, des manches de trente secondes.',
    icon: 'playClock' as IconName,
  },
]
