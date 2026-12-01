import 'server-only'

import { prisma } from '@/core/lib/db'
import { RECAP_SETTINGS } from '@/declarations/configurations/settings'
import { DAY_MS } from '@/utils/constants/time'

/**
 * Window of a recap
 * @typedef {Object} RecapWindow
 * @property {Date} since - Start
 * @property {Date} until - End
 */

export interface RecapWindow {
  since: Date
  until: Date
}

// Window never reaches past setting
const clampSince = (since: Date, now: Date): Date =>
  new Date(Math.max(+since, +now - RECAP_SETTINGS.maxWindowDays * DAY_MS))

/**
 * Mark the member as around now
 * @param {string} accountId - Account identifier
 * @return {Promise<void>} - Stamped
 */

export const stampPresence = async (accountId: string): Promise<void> => {
  await prisma.account.update({ where: { id: accountId }, data: { recapSeenAt: new Date() } })
}

/**
 * Window of one member
 * @param {string} accountId - Account identifier
 * @param {Date | null} from - Start picked by hand
 * @param {Date} now - Present moment
 * @return {Promise<RecapWindow | null>} - Window
 */

export const resolveWindow = async (
  accountId: string,
  from: Date | null,
  now: Date
): Promise<RecapWindow | null> => {
  if (from) return { since: clampSince(from, now), until: now }

  const account = await prisma.account.findUnique({
    where: { id: accountId },
    select: { recapSeenAt: true },
  })

  // First visit has nothing behind it
  if (!account?.recapSeenAt) {
    await stampPresence(accountId)

    return null
  }

  return { since: clampSince(account.recapSeenAt, now), until: now }
}
