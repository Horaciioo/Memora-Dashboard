import type { InstallGuide } from '@/types/system/installGuide'

/**
 * Missing line on iPhone
 * @type {InstallGuide}
 */

export const IPHONE_HELP_GUIDE: InstallGuide = {
  screens: [
    { caption: 'Fais défiler ou touche « En voir plus »', view: 'iosMore' },
    { caption: 'Toujours absente ? « Modifier les actions »', view: 'iosEdit' },
  ],
}
