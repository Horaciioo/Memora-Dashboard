import type { InstallGuide } from '@/types/system/installGuide'

/**
 * Chrome on Android
 * @type {InstallGuide}
 */

export const ANDROID_GUIDE: InstallGuide = {
  lines: ['Super ! Voici comment faire dans Chrome, écran par écran.'],
  screens: [
    { caption: 'Touche le menu «\u00a0⋮\u00a0» en haut', view: 'droidBar' },
    { caption: 'Choisis « Ajouter à l’écran d’accueil »', view: 'droidMenu' },
    { caption: 'Confirme avec « Installer »', view: 'droidDialog' },
  ],
}
