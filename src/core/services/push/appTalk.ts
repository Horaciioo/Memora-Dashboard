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
 * Whether the dashboard hands over to the install talk
 * @param {SessionUser} session - Signed-in member
 * @return {Promise<boolean>} - No device hears them yet
 */

export const isAppTalkDue = async (session: SessionUser): Promise<boolean> => {
  // A borrowed view changes nothing
  if (!isPushConfigured() || isSimulated(session)) return false
  if ((await cookies()).has(JOIN_LATER_COOKIE)) return false

  const account = await prisma.account.findUnique({
    where: { id: session.id },
    select: {
      seenGuides: true,
      _count: {
        select: {
          pushSubscriptions: { where: { session: { expiresAt: { gt: new Date() } } } },
        },
      },
    },
  })
  if (!account || account._count.pushSubscriptions > 0) return false

  // The first visit goes first
  const { seenGuides } = account
  const isTouring =
    seenGuides.includes(GUIDE_KEYS.tourIntro) &&
    !seenGuides.includes(GUIDE_KEYS.tourDone) &&
    !seenGuides.includes(GUIDE_KEYS.tourSkipped)

  return !isTouring && (await readTourState(session, [])) === null
}
