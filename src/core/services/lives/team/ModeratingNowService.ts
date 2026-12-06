import 'server-only'

import { prisma } from '@/core/lib/db'
import type { ModeratingNowView } from '@/types/live/moderation'
import { LiveStatuses } from '@/utils/constants/live/lives'

/**
 * Live the member moderates now
 * @param {string} accountId - Member
 * @return {Promise<ModeratingNowView | null>} - Latest open stretch
 */

export const readModeratingNow = async (accountId: string): Promise<ModeratingNowView | null> => {
  const stint = await prisma.liveModStint.findFirst({
    where: { accountId, stoppedAt: null, live: { status: LiveStatuses.Live } },
    select: { live: { select: { title: true, platform: true } } },
    orderBy: { startedAt: 'desc' },
  })

  return stint ? { title: stint.live.title, platform: stint.live.platform } : null
}
