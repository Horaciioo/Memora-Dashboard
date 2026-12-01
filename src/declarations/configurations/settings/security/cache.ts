import cache from '@/configurations/system/cache.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * Client query cache
 * @type {{ staleMs: number, gcMs: number, readRetries: number, refreshMs: number }}
 */

export const CACHE_SETTINGS = {
  staleMs: readInteger(cache.staleMs, { path: 'system/cache.staleMs', fallback: 30000, min: 0 }),
  gcMs: readInteger(cache.gcMs, { path: 'system/cache.gcMs', fallback: 300000, min: 0 }),
  readRetries: readInteger(cache.readRetries, {
    path: 'system/cache.readRetries',
    fallback: 1,
    min: 0,
    max: 5,
  }),
  refreshMs: readInteger(cache.refreshMs, {
    path: 'system/cache.refreshMs',
    fallback: 30000,
    min: 0,
  }),
} as const
