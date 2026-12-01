import { SECOND_MS } from '@/utils/constants/time'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'

/**
 * Fields same log gesture
 * @typedef {Object} GestureKey
 */

export interface GestureKey {
  kind: string
  actorPlatformUserId: string | null
  targetPlatformUserId: string | null
  occurredAt: Date
}

// Kinds where Memora never knows viewer
const BLIND_TARGET_KINDS = new Set([
  'AUTOMOD_APPROVE',
  'AUTOMOD_DENY',
  'UNBAN_REQUEST_APPROVE',
  'UNBAN_REQUEST_DENY',
])

/**
 * Whether Memora & platform line match
 * @param {GestureKey} memora - Line written from Memora
 * @param {GestureKey} platform - Line the platform reported
 * @param {number} [windowSeconds] - Longest gap
 * @return {boolean} - Same gesture
 */

export const isSameGesture = (
  memora: GestureKey,
  platform: GestureKey,
  windowSeconds = LIVE_SETTINGS.echoWindowSeconds
): boolean => {
  if (memora.kind !== platform.kind) return false
  if (memora.actorPlatformUserId !== platform.actorPlatformUserId) return false
  if (
    Math.abs(memora.occurredAt.getTime() - platform.occurredAt.getTime()) >
    windowSeconds * SECOND_MS
  ) {
    return false
  }
  // The viewer
  const blind = memora.targetPlatformUserId === null && BLIND_TARGET_KINDS.has(memora.kind)

  return blind || memora.targetPlatformUserId === platform.targetPlatformUserId
}
