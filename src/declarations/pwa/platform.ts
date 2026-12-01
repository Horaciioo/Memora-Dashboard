import type { JoinDevice } from '@/types/system/installGuide'

/**
 * Media query for installed app window
 * @type {string}
 */

export const STANDALONE_QUERY = '(display-mode: standalone)'

/**
 * Apple handhelds
 * @type {{ agent: RegExp, desktopPlatform: string }}
 */

export const APPLE_MOBILE = { agent: /iPad|iPhone|iPod/, desktopPlatform: 'MacIntel' } as const

/**
 * Apple browsers that cannot install
 * @type {RegExp}
 */

export const APPLE_OTHER_BROWSERS = /CriOS|FxiOS|EdgiOS|OPiOS/

// Browsers hosted inside another app
export const IN_APP_BROWSERS = /Discord|Instagram|FBAN|FBAV|Snapchat|TikTok|; wv\)/

/**
 * Drawn browsers in match order
 * @type {readonly { device: JoinDevice, agent: RegExp }[]}
 */

export const GUIDE_BROWSERS: readonly { device: JoinDevice; agent: RegExp }[] = [
  { device: 'samsung', agent: /SamsungBrowser/ },
  // Firefox keeps plain words
  { device: 'android', agent: /Android(?!.*(Firefox|EdgA|OPR))/ },
  { device: 'desktop', agent: /^(?!.*(Android|Mobile)).*(Chrome|Edg)\// },
]
