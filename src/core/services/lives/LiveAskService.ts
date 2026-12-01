import 'server-only'

import type { Prisma } from '@prisma/client'

import { prisma } from '@/core/lib/db'
import { notFound } from '@/core/lib/errors'
import { activeAbsenceFilter } from '@/core/services/absences/AbsenceService/shape'
import { readRosterFor } from '@/core/services/calendar/attendance/roster'
import type { LiveAsk, LiveGroups } from '@/types/live/liveAsks'
import { OPEN_LIVE_STATUSES } from '@/utils/constants/live/lives'
import { LEADERSHIP_ROLES } from '@/utils/constants/access/hierarchy'
import { AttendanceStatuses } from '@/utils/constants/organisation/meetings'

// Live behind a roll-call
const openLive: Prisma.LiveWhereInput = { status: { in: [...OPEN_LIVE_STATUSES] } }

/**
 * Roll-calls waiting on a member
 * @param {string} accountId - Member
 * @return {Promise<LiveAsk[]>} - One per event
 */

export const myLiveAsks = async (accountId: string): Promise<LiveAsk[]> => {
  const rows = await prisma.eventAttendance.findMany({
    where: {
      accountId,
      status: AttendanceStatuses.Pending,
      // Leadership is never asked
      account: { role: { notIn: LEADERSHIP_ROLES } },
      event: {
        rollCall: true,
        // Live is open by its status
        OR: [{ live: { is: openLive } }, { live: { is: null }, endsAt: { gt: new Date() } }],
      },
    },
    include: {
      event: {
        select: {
          id: true,
          title: true,
          startsAt: true,
          endsAt: true,
          live: { select: { id: true, youtuber: { select: { name: true } } } },
        },
      },
    },
    orderBy: { event: { startsAt: 'asc' } },
  })

  return rows.map((row) => ({
    eventId: row.event.id,
    liveId: row.event.live?.id ?? '',
    title: row.event.title,
    creator: row.event.live?.youtuber.name ?? '',
    startsAt: row.event.startsAt.toISOString(),
    endsAt: row.event.endsAt?.toISOString() ?? null,
  }))
}

/**
 * Who answered what on one live
 * @param {string} eventId - Roll-call event of the live
 * @param {string} viewerId - Responsable or Référent reading
 * @return {Promise<LiveGroups>} - Four groups of people
 */

export const liveGroups = async (eventId: string, viewerId: string): Promise<LiveGroups> => {
  const event = await prisma.calendarEvent.findUnique({
    where: { id: eventId },
    select: { startsAt: true, endsAt: true, title: true, live: { select: { id: true } } },
  })
  if (!event?.live) throw notFound()

  const roster = await readRosterFor(eventId, viewerId, true)
  const unanswered = [...roster.absent, ...roster.pending]
  const away = await prisma.absence.findMany({
    where: {
      accountId: { in: unanswered.map((person) => person.id) },
      ...activeAbsenceFilter(event.startsAt, event.endsAt ?? event.startsAt),
    },
    select: { accountId: true },
  })
  const onLeave = new Set(away.map((row) => row.accountId))

  return {
    title: event.title,
    present: roster.present,
    absent: roster.absent.filter((person) => !onLeave.has(person.id)),
    pending: roster.pending.filter((person) => !onLeave.has(person.id)),
    onLeave: unanswered.filter((person) => onLeave.has(person.id)),
  }
}
