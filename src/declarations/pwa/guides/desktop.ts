import type { InstallGuide } from '@/types/system/installGuide'

/**
 * Chrome or Edge on computer
 * @type {InstallGuide}
 */

export const DESKTOP_GUIDE: InstallGuide = {
  lines: ['Super ! Voici comment faire sur ton ordinateur.'],
  screens: [
    { caption: 'Clique sur l’icône d’installation', view: 'deskBar' },
    { caption: 'Sinon : «\u00a0⋮\u00a0» puis « Enregistrer et partager »', view: 'deskMenu' },
  ],
}
