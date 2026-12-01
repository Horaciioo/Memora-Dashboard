import {
  APPLE_MOBILE,
  APPLE_OTHER_BROWSERS,
  GUIDE_BROWSERS,
  IN_APP_BROWSERS,
  STANDALONE_QUERY,
} from '@/declarations/pwa/platform'
import type { JoinDevice } from '@/types/system/installGuide'
import type { PushSupport } from '@/types/system/pwa'

/**
 * Whether Memora runs as app
 * @return {boolean} - Standalone window
 */

export const isStandalone = (): boolean =>
  window.matchMedia(STANDALONE_QUERY).matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true

/**
 * Whether device is iPhone or iPad
 * @return {boolean} - Apple handheld
 */

export const isAppleMobile = (): boolean =>
  APPLE_MOBILE.agent.test(navigator.userAgent) ||
  (navigator.platform === APPLE_MOBILE.desktopPlatform && navigator.maxTouchPoints > 1)

/**
 * Whether Apple browser is not Safari
 * @return {boolean} - Third-party browser
 */

export const isAppleOtherBrowser = (): boolean =>
  isAppleMobile() && APPLE_OTHER_BROWSERS.test(navigator.userAgent)

/**
 * What this browser allows for pushes
 * @return {PushSupport} - Support level
 */

export const readPushSupport = (): PushSupport => {
  const hasApi = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window
  if (!hasApi) return isAppleMobile() && !isStandalone() ? 'needsInstall' : 'unsupported'
  if (Notification.permission === 'denied') return 'denied'

  return 'available'
}

/**
 * Decode base64url push key
 * @param {string} value - Base64url key
 * @return {Uint8Array<ArrayBuffer>} - Raw bytes
 */

export const decodeKey = (value: string): Uint8Array<ArrayBuffer> => {
  const padded = `${value}${'='.repeat((4 - (value.length % 4)) % 4)}`
  const binary = atob(padded.replace(/-/g, '+').replace(/_/g, '/'))

  return Uint8Array.from(binary, (char) => char.charCodeAt(0))
}

/**
 * Page opened inside another application
 * @return {boolean} - Cannot install from here
 */

export const isInAppBrowser = (): boolean => IN_APP_BROWSERS.test(navigator.userAgent)

/**
 * Browser whose menus are drawn
 * @return {JoinDevice | null} - Null when unknown
 */

export const readJoinDevice = (): JoinDevice | null => {
  if (isAppleMobile()) return 'iphone'

  const found = GUIDE_BROWSERS.find(({ agent }) => agent.test(navigator.userAgent))

  return found?.device ?? null
}
