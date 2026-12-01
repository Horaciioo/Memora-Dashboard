'use client'

import { useQuery } from '@tanstack/react-query'

import { apiGet } from '@/core/lib/api/client'
import { QUERY_KEYS } from '@/core/lib/api/keys'
import { API_ROUTES } from '@/core/lib/api/routes'
import { groupOpenSlots } from '@/core/lib/calendar/slotRanges'
import type { CalendarEntry } from '@/types/organisation/calendar'
import { CalendarKinds } from '@/utils/constants/organisation/calendar'
import { dayBounds, lastDayKey, toDayKey } from '@/utils/format/domains/calendar'

// Whole days, midnight to midnight
const FIRST_HOUR = 0
const LAST_HOUR = 23

/**
 * Events running inside a period, read past the window on screen
 * @param {CalendarEntry} period - Opened period
 * @param {string} [sessionId] - Bounds the read to one academy session
 * @return {{ events: CalendarEntry[], isLoading: boolean, hasFailed: boolean }} - Events by start
 */

export const usePeriodEvents = (period: CalendarEntry, sessionId?: string) => {
  const first = toDayKey(period.startsAt)
  const last = lastDayKey(period.startsAt, period.endsAt)
  const from = dayBounds(first, FIRST_HOUR, LAST_HOUR).startsAt.toISOString()
  const to = dayBounds(last, FIRST_HOUR, LAST_HOUR).endsAt.toISOString()

  const query = useQuery({
    queryKey: QUERY_KEYS.calendar(from, to, sessionId),
    queryFn: ({ signal }) =>
      apiGet<CalendarEntry[]>(API_ROUTES.calendar(from, to, sessionId), signal),
    staleTime: 0,
  })

  // The server window may overflow the period
  const inside = (query.data ?? []).filter(
    (entry) =>
      entry.kind === CalendarKinds.Event &&
      toDayKey(entry.startsAt) <= last &&
      lastDayKey(entry.startsAt, entry.endsAt) >= first
  )
  const events = groupOpenSlots(inside).sort((left, right) =>
    left.startsAt.localeCompare(right.startsAt)
  )

  return { events, isLoading: query.isPending, hasFailed: query.isError }
}
