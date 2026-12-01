import type { InstallGuide } from '@/types/system/installGuide'

/**
 * Safari on iPhone
 * @type {InstallGuide}
 */

export const IPHONE_GUIDE: InstallGuide = {
  lines: [
    'Super ! Voici comment faire dans Safari, écran par écran.',
    'Sur un iPhone plus ancien, le bouton Partager est directement en bas.',
  ],
  screens: [
    { caption: 'Touche «\u00a0•••\u00a0» en bas de Safari', view: 'iosBar' },
    { caption: 'Choisis « Partager »', view: 'iosMenu' },
    { caption: 'Puis « Sur l’écran d’accueil »', view: 'iosShare' },
    { caption: 'Touche « Ajouter »', view: 'iosConfirm' },
  ],
}
