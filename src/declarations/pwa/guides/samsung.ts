import type { InstallGuide } from '@/types/system/installGuide'

/**
 * Samsung Internet on Galaxy
 * @type {InstallGuide}
 */

export const SAMSUNG_GUIDE: InstallGuide = {
  lines: ['Super ! Voici comment faire sur Samsung Internet, écran par écran.'],
  screens: [
    { caption: 'Touche le menu en bas à droite', view: 'oneBar' },
    { caption: 'Choisis « Ajouter la page à »', view: 'oneMenu' },
    { caption: 'Puis « Écran d’accueil »', view: 'oneAddTo' },
    { caption: 'Touche « Ajouter »', view: 'oneConfirm' },
  ],
}
