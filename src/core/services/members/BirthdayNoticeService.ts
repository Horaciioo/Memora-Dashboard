import 'server-only'

import { prisma } from '@/core/lib/db'
import { birthdaysBetween } from '@/core/services/calendar/projections/people'
import { notify } from '@/core/services/system/NotificationService'
import type { Prisma } from '@prisma/client'
import { GONE_MEMBER_STATUSES, MemberRoles } from '@/utils/constants/access/hierarchy'
import { NOTIFICATION_KINDS } from '@/utils/constants/notifications'
import { endOfDay, startOfDay } from '@/utils/format/time/days'

// People still around, bots aside
const PRESENT = {
  leftAt: null,
  anonymisedAt: null,
  botKind: null,
  status: { notIn: GONE_MEMBER_STATUSES },
} satisfies Prisma.AccountWhereInput

/**
 * Responsables and moderators sharing a creator
 * @param {string[]} youtuberIds - Creators of the celebrated member
 * @return {Promise<string[]>} - Account identifiers
 */

const readAudience = async (youtuberIds: string[]): Promise<string[]> => {
  const shared = { youtuberId: { in: youtuberIds } }
  const attached = { youtubers: { some: { id: { in: youtuberIds } } } }

  const rows = await prisma.account.findMany({
    where: {
      ...PRESENT,
      frozenAt: null,
      NOT: { pushMutedCategories: { has: 'birthdays' } },
      OR: [
        { role: MemberRoles.Moderateur, ...attached },
        {
          role: MemberRoles.Responsable,
          // A responsable also reaches the creators they lead
          OR: [
            attached,
            { ledYoutubers: { some: shared } },
            { ledTeams: { some: { team: shared } } },
          ],
        },
      ],
    },
    select: { id: true },
  })

  return rows.map((row) => row.id)
}

/**
 * Members already told about one birthday today
 * @param {string} celebratedId - Celebrated member
 * @param {Date} now - Moment of the run
 * @return {Promise<Set<string>>} - Account identifiers
 */

const alreadyTold = async (celebratedId: string, now: Date): Promise<Set<string>> => {
  const rows = await prisma.notification.findMany({
    where: {
      kind: NOTIFICATION_KINDS.ids.BirthdayToday,
      targetId: celebratedId,
      createdAt: { gte: startOfDay(now) },
    },
    select: { recipientId: true },
  })

  return new Set(rows.map((row) => row.recipientId))
}

/**
 * Tell the teams about today's birthdays, a retried run telling nobody twice
 * @param {Date} [now] - Moment of the run
 * @return {Promise<void>} - Told
 */

export const runBirthdayNotices = async (now: Date = new Date()): Promise<void> => {
  // Consent is already filtered there
  const today = await birthdaysBetween(startOfDay(now), endOfDay(now), {
    isGlobal: true,
    youtuberIds: [],
    activeYoutuberId: null,
  })
  if (today.length === 0) return

  const celebrated = await prisma.account.findMany({
    where: { ...PRESENT, id: { in: today.map((row) => row.accountId) } },
    select: { id: true, displayName: true, youtubers: { select: { id: true } } },
  })

  for (const member of celebrated) {
    const [audience, told] = await Promise.all([
      readAudience(member.youtubers.map((youtuber) => youtuber.id)),
      alreadyTold(member.id, now),
    ])

    // As actor, the member lends their portrait and is never a recipient
    await notify({
      kind: 'BirthdayToday',
      recipients: audience.filter((id) => !told.has(id)),
      actorId: member.id,
      target: 'birthday',
      targetId: member.id,
      subject: member.displayName,
    })
  }
}
