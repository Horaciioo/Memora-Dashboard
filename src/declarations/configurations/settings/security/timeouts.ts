import timeouts from '@/configurations/system/timeouts.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * Request time limits
 * @type {{ readMs: number, writeMs: number, externalMs: number }}
 */

export const TIMEOUT_SETTINGS = {
  readMs: readInteger(timeouts.readMs, {
    path: 'system/timeouts.readMs',
    fallback: 20000,
    min: 1000,
  }),
  writeMs: readInteger(timeouts.writeMs, {
    path: 'system/timeouts.writeMs',
    fallback: 60000,
    min: 1000,
  }),
  externalMs: readInteger(timeouts.externalMs, {
    path: 'system/timeouts.externalMs',
    fallback: 10000,
    min: 1000,
  }),
} as const
