import authentication from '@/configurations/system/authentication.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * Sign-in and session bounds
 * @type {{ sessionDays: number, stateTtlSeconds: number, avatarSize: number, bannerSize: number, maxConcurrentSessions: number }}
 */

export const AUTH_SETTINGS = {
  sessionDays: readInteger(authentication.sessionDays, {
    path: 'system/authentication.sessionDays',
    fallback: 14,
    min: 1,
    max: 90,
  }),
  stateTtlSeconds: readInteger(authentication.stateTtlSeconds, {
    path: 'system/authentication.stateTtlSeconds',
    fallback: 600,
    min: 60,
    max: 3600,
  }),
  avatarSize: readInteger(authentication.avatarSize, {
    path: 'system/authentication.avatarSize',
    fallback: 128,
    min: 16,
    max: 4096,
  }),
  bannerSize: readInteger(authentication.bannerSize, {
    path: 'system/authentication.bannerSize',
    fallback: 1024,
    min: 16,
    max: 4096,
  }),
  maxConcurrentSessions: readInteger(authentication.maxConcurrentSessions, {
    path: 'system/authentication.maxConcurrentSessions',
    fallback: 10,
    min: 1,
  }),
  // Life of a Discord identity check
  identityCheckHours: readInteger(authentication.identityCheckHours, {
    path: 'system/authentication.identityCheckHours',
    fallback: 48,
    min: 1,
    max: 336,
  }),
  // Pseudonyms asked before a responsable is called
  identityAttempts: readInteger(authentication.identityAttempts, {
    path: 'system/authentication.identityAttempts',
    fallback: 2,
    min: 1,
    max: 5,
  }),
}
