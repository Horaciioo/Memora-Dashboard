import 'server-only'

import { cookies } from 'next/headers'

import { isSimulated } from '@/core/lib/auth/simulation'
import { prisma } from '@/core/lib/db'
import { readTourState } from '@/core/services/tour/TourService'
import { GUIDE_KEYS } from '@/declarations/academy/welcome'
import { JOIN_LATER_COOKIE } from '@/declarations/pwa/join'
import { isPushConfigured } from '@/declarations/pwa/vapid'
import type { SessionUser } from '@/types/people/auth'

/**
 * Whether no device hears Memora
 * @param {SessionUser} session - Signed-in member
 * @return {Promise<boolean>} - Nothing subscribed
 */

export const lacksPushDevice = async (session: SessionUser): Promise<boolean> => {
  // A borrowed view changes nothing
  if (!isPushConfigured() || isSimulated(session)) return false

  const devices = await prisma.pushSubscription.count({
    where: { accountId: session.id, session: { expiresAt: { gt: new Date() } } },
  })

  return devices === 0
}

/**
 * Whether install talk comes first
 * @param {SessionUser} session - Signed-in member
 * @return {Promise<boolean>} - Talk first
 */

export const isAppTalkDue = async (session: SessionUser): Promise<boolean> => {
  const later = (await cookies()).has(JOIN_LATER_COOKIE)
  if (later || !(await lacksPushDevice(session))) return false

  const account = await prisma.account.findUnique({
    where: { id: session.id },
    select: { seenGuides: true },
  })
  if (!account) return false

  // The first visit goes first
  const { seenGuides } = account
  const isTouring =
    seenGuides.includes(GUIDE_KEYS.tourIntro) &&
    !seenGuides.includes(GUIDE_KEYS.tourDone) &&
    !seenGuides.includes(GUIDE_KEYS.tourSkipped)

  return !isTouring && (await readTourState(session, [])) === null
}
