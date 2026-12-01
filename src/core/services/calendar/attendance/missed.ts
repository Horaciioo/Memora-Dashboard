import 'server-only'
import { prisma } from '@/core/lib/db'
import { eventsAskingHours } from '@/core/services/calendar/attendance/roster'
import type { PendingRollCall } from '@/core/services/calendar/attendance/rollCall'
import { CALENDAR_SETTINGS } from '@/declarations/configurations/settings'
import { LEADERSHIP_ROLES } from '@/utils/constants/access/hierarchy'
import { AttendanceStatuses } from '@/utils/constants/organisation/meetings'
import type { AttendanceStatusName } from '@/utils/constants/organisation/workflow'
import { DAY_MS } from '@/utils/constants/time'

/**
 * Roll-calls left unanswered once over
 * @param {string} accountId - Signed-in member
 * @return {Promise<PendingRollCall[]>} - Events still open to an answer
 */

export const missedRollCalls = async (accountId: string): Promise<PendingRollCall[]> => {
  const now = new Date()
  const limit = new Date(+now - CALENDAR_SETTINGS.rollCallAnswerDays * DAY_MS)

  const rows = await prisma.eventAttendance.findMany({
    where: {
      accountId,
      status: AttendanceStatuses.Pending,
      // Leadership is never asked
      account: { role: { notIn: LEADERSHIP_ROLES } },
      event: {
        rollCall: true,
        // Over & inside the window
        startsAt: { gte: limit, lt: now },
        OR: [{ endsAt: { lt: now } }, { endsAt: null }],
      },
    },
    include: {
      event: { select: { id: true, title: true, emoji: true, startsAt: true, endsAt: true } },
    },
    orderBy: { event: { startsAt: 'asc' } },
  })

  const asking = await eventsAskingHours(rows.map((row) => row.event.id))

  return rows.map((row) => ({
    eventId: row.event.id,
    title: row.event.title,
    emoji: row.event.emoji,
    startsAt: row.event.startsAt.toISOString(),
    endsAt: row.event.endsAt?.toISOString() ?? null,
    status: row.status as AttendanceStatusName,
    asksHours: asking.has(row.event.id),
  }))
}
