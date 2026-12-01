import admission from '@/configurations/system/rate-limits/admission/limit.json'
import clientErrors from '@/configurations/system/rate-limits/clientErrors/limit.json'
import exportLimit from '@/configurations/system/rate-limits/export/limit.json'
import lookup from '@/configurations/system/rate-limits/lookup/limit.json'
import mistralMember from '@/configurations/system/rate-limits/mistral/member/limit.json'
import mistralTeam from '@/configurations/system/rate-limits/mistral/team/limit.json'
import moderation from '@/configurations/system/rate-limits/moderation/limit.json'
import mutation from '@/configurations/system/rate-limits/mutation/limit.json'
import nexus from '@/configurations/system/rate-limits/nexus/limit.json'
import nexusWrite from '@/configurations/system/rate-limits/nexus/write/limit.json'
import read from '@/configurations/system/rate-limits/read/limit.json'
import search from '@/configurations/system/rate-limits/search/limit.json'
import signIn from '@/configurations/system/rate-limits/signIn/limit.json'
import twoFactor from '@/configurations/system/rate-limits/twoFactor/limit.json'
import unbanPublic from '@/configurations/system/rate-limits/unban/public/limit.json'
import unbanSubmit from '@/configurations/system/rate-limits/unban/submit/limit.json'
import upload from '@/configurations/system/rate-limits/upload/limit.json'
import { readInteger, readNode } from '@/declarations/configurations/readers'

/**
 * Folder & declared window of each policy
 * @type {Record<string, { folder: string, window: unknown }>}
 */

export const RATE_LIMIT_FILES: Record<string, { folder: string; window: unknown }> = {
  signIn: { folder: 'signIn', window: signIn },
  admission: { folder: 'admission', window: admission },
  mutation: { folder: 'mutation', window: mutation },
  read: { folder: 'read', window: read },
  upload: { folder: 'upload', window: upload },
  search: { folder: 'search', window: search },
  export: { folder: 'export', window: exportLimit },
  twoFactor: { folder: 'twoFactor', window: twoFactor },
  lookup: { folder: 'lookup', window: lookup },
  moderation: { folder: 'moderation', window: moderation },
  nexus: { folder: 'nexus', window: nexus },
  nexusWrite: { folder: 'nexus/write', window: nexusWrite },
  clientErrors: { folder: 'clientErrors', window: clientErrors },
  mistralMember: { folder: 'mistral/member', window: mistralMember },
  mistralTeam: { folder: 'mistral/team', window: mistralTeam },
  unbanSubmit: { folder: 'unban/submit', window: unbanSubmit },
  unbanPublic: { folder: 'unban/public', window: unbanPublic },
}

/**
 * One rate limit window
 * @typedef {Object} RateLimitWindow
 * @property {number} windowSeconds - Window length
 * @property {number} max - Attempts allowed
 */

export interface RateLimitWindow {
  windowSeconds: number
  max: number
}

/**
 * Read one rate limit window
 * @param {string} name - Policy name
 * @param {RateLimitWindow} fallback - Default window
 * @return {RateLimitWindow} - Bounded window
 */

export const readRateLimitWindow = (name: string, fallback: RateLimitWindow): RateLimitWindow => {
  const file = RATE_LIMIT_FILES[name]
  const path = `system/rate-limits/${file?.folder ?? name}/limit`
  const node = readNode(file?.window, path)

  return {
    windowSeconds: readInteger(node.windowSeconds, {
      path: `${path}.windowSeconds`,
      fallback: fallback.windowSeconds,
      min: 1,
    }),
    max: readInteger(node.max, { path: `${path}.max`, fallback: fallback.max, min: 1 }),
  }
}
