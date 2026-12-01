import 'server-only'

import { listEntries } from '@/core/services/calendar/CalendarService'
import { readCalendarScope } from '@/core/services/calendar/visibility'
import { HOME_SETTINGS } from '@/declarations/configurations/settings'
import type { PermissionHelpers, SessionUser } from '@/types/people/auth'
import type { HomePlanned } from '@/types/people/personal'
import { AttendanceStatuses } from '@/utils/constants/organisation/meetings'
import { CalendarSources } from '@/utils/constants/organisation/calendar'
import type { CalendarSourceName } from '@/utils/constants/organisation/workflow'
import { Permissions } from '@/utils/constants/access/permissions'
import { addDays, startOfDay } from '@/utils/format/time/days'

// Told apart on the home: birthdays have their own box, absences stay on the calendar
const LEFT_OUT: CalendarSourceName[] = [CalendarSources.Birthday, CalendarSources.Absence]

/**
 * Read what the calendar plans next for a member, one more than the home shows so it knows
 * whether a continuation exists
 * @param {SessionUser} session - Signed-in member
 * @param {PermissionHelpers} access - Permission helpers
 * @param {{ days?: number, limit?: number }} [window] - Days looked at and entries kept, the home's own by default
 * @return {Promise<HomePlanned[]>} - Coming entries, soonest first
 */

export const upcomingPlans = async (
  session: SessionUser,
  access: PermissionHelpers,
  {
    days = HOME_SETTINGS.plannedWindowDays,
    limit = HOME_SETTINGS.plannedMax + 1,
  }: { days?: number; limit?: number } = {}
): Promise<HomePlanned[]> => {
  if (!access.can(Permissions.CalendarRead)) return []

  const now = new Date()
  const entries = await listEntries({
    from: startOfDay(now),
    to: addDays(now, days),
    viewerId: session.id,
    access,
    scope: await readCalendarScope(session, access),
  })

  return (
    entries
      .filter((entry) => !LEFT_OUT.includes(entry.source))
      // Interviews are the viewer's own unless they manage the session
      .filter(
        (entry) =>
          entry.source !== CalendarSources.RecruitmentInterview ||
          access.can(Permissions.RecruitmentManage) ||
          entry.mine
      )
      // A declined presence leaves the plan
      .filter((entry) => entry.attendance?.mine !== AttendanceStatuses.Absent)
      // What ended earlier today stays, struck through
      .filter((entry) => new Date(entry.endsAt ?? entry.startsAt) >= startOfDay(now))
      .slice(0, limit)
      .map((entry) => ({
        id: entry.id,
        title: entry.title,
        face: entry.face ?? null,
        startsAt: entry.startsAt,
        allDay: entry.allDay,
        isDone: !entry.allDay && new Date(entry.endsAt ?? entry.startsAt) < now,
      }))
  )
}
