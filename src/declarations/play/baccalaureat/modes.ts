import type { IconName } from '@/declarations/ui/glyphs/icons'

// Bac modes offered, categories are the host's pick in the drawer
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
    hint: 'Trois catégories, des manches de trente secondes.',
    icon: 'playClock' as IconName,
  },
]
