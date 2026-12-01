import type { Tone } from '@/declarations/ui/theme/shared'
import type { PushDeliveryStatusName } from '@/utils/constants/platform/push'

/**
 * Browser subscription hosts
 * @type {readonly string[]}
 */

export const PUSH_SERVICE_HOSTS: readonly string[] = [
  // Chrome
  'fcm.googleapis.com',
  // Safari on iOS
  'push.apple.com',
  // Firefox
  'push.services.mozilla.com',
  // Edge on Windows
  'notify.windows.com',
]

/**
 * Longest values a subscription may carry
 * @type {{ endpoint: number, key: number }}
 */

export const PUSH_INPUT_LIMITS = { endpoint: 1024, key: 256 } as const

/**
 * Shape of a browser key
 * @type {RegExp}
 */

export const PUSH_KEY_PATTERN = /^[A-Za-z0-9_-]+=*$/

/**
 * Characters of a push topic
 * @type {number}
 */

export const PUSH_TOPIC_LENGTH = 32

/**
 * Browser key of a deliberate opt-out
 * @type {string}
 */

export const PUSH_OPT_OUT_KEY = 'memora:push-off'

/**
 * Query key of journal cursor
 * @type {string}
 */

export const PUSH_JOURNAL_CURSOR = 'apres'

/**
 * Colour of each journal outcome
 * @type {Record<PushDeliveryStatusName, Tone>}
 */

export const PUSH_STATUS_TONES: Record<PushDeliveryStatusName, Tone> = {
  Pending: 'neutral',
  Sent: 'success',
  Failed: 'danger',
  Expired: 'caution',
}
