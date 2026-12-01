import 'server-only'

import { prisma } from '@/core/lib/db'
import { syncStages } from '@/core/services/academy/parkour/ParkourService'
import { tallyJuniors } from '@/core/services/academy/parkour/PresenceService'
import { AcademyJuniorStatuses, AcademySessionStatuses } from '@/utils/constants/training/academy'
/**
 * Recount running junior lives
 * @param {string[]} accountIds - Accounts whose count may have moved
 * @return {Promise<string[]>} - Junior seats whose count changed
 */

export const syncJuniorLives = async (accountIds: string[]): Promise<string[]> => {
  if (accountIds.length === 0) return []

  const juniors = await prisma.academyJunior.findMany({
    where: {
      accountId: { in: accountIds },
      status: AcademyJuniorStatuses.Active,
      session: { status: AcademySessionStatuses.Running },
    },
    select: { id: true, accountId: true, startedAt: true, leftAt: true, liveCount: true },
  })

  // Same tally as presences tab
  const tallies = await tallyJuniors(juniors)
  const changed: string[] = []

  for (const junior of juniors) {
    const count = tallies.find((tally) => tally.juniorId === junior.id)?.present ?? 0
    if (count === junior.liveCount) continue

    await prisma.academyJunior.update({ where: { id: junior.id }, data: { liveCount: count } })
    changed.push(junior.id)
  }

  // Threshold reached brings check-in due
  await syncStages(changed)

  return changed
}
