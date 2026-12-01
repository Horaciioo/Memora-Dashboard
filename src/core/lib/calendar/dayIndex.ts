import { CalendarKinds } from '@/utils/constants/organisation/calendar'
import type { CalendarEntry } from '@/types/organisation/calendar'
import type { CalendarDay, CalendarUnit } from '@/utils/format/domains/calendar'
import { coversDay, lastDayKey, toDayKey } from '@/utils/format/domains/calendar'

export interface DayIndex {
  entriesOf: (dayKey: string, kind: string) => CalendarEntry[]
  periodsOn: (dayKey: string) => CalendarEntry[]
  periodAt: (dayKey: string) => CalendarEntry | undefined
  stretchedOn: (dayKey: string) => CalendarEntry[]
  cardsOf: (dayKey: string, isMobile: boolean) => CalendarEntry[]
}

/**
 * Opens & closes on the same day
 * @param {CalendarEntry} entry - Entry to test
 * @return {boolean} - Single day
 */

export const isSingleDay = (entry: CalendarEntry): boolean =>
  toDayKey(entry.startsAt) === lastDayKey(entry.startsAt, entry.endsAt)

/**
 * Entries sorted by day
 * @param {CalendarDay[]} days - Days on screen
 * @param {CalendarEntry[]} visible - Entries kept
 * @param {CalendarUnit} unit - Span browsed
 * @return {DayIndex} - Lookups by day
 */

export const createDayIndex = (
  days: CalendarDay[],
  visible: CalendarEntry[],
  unit: CalendarUnit
): DayIndex => {
  // Entry lands on each run day
  const byDay = new Map(
    days.map((day) => [
      day.key,
      visible.filter((entry) => coversDay(entry.startsAt, entry.endsAt, day.key)),
    ])
  )

  // Started earlier
  const cardDayOf = (entry: CalendarEntry) => {
    const opening = toDayKey(entry.startsAt)
    const firstDay = days[0]?.key ?? opening

    return opening < firstDay ? firstDay : opening
  }

  const entriesOf = (dayKey: string, kind: string) =>
    (byDay.get(dayKey) ?? []).filter(
      (entry) =>
        entry.kind === kind &&
        // Card belongs to its open day
        (kind !== CalendarKinds.Event || entry.allDay || cardDayOf(entry) === dayKey)
    )

  // Multi-day periods framed around
  const periodsOn = (dayKey: string) =>
    entriesOf(dayKey, CalendarKinds.Period).filter((entry) => !isSingleDay(entry))

  // Multi-day events run as one bar
  const stretchedOn = (dayKey: string) =>
    (byDay.get(dayKey) ?? []).filter(
      (entry) =>
        entry.kind === CalendarKinds.Event &&
        !isSingleDay(entry) &&
        (unit === 'month' || entry.allDay)
    )

  return {
    entriesOf,
    periodsOn,
    // Frame lies on top of day
    periodAt: (dayKey) => periodsOn(dayKey).at(-1),
    stretchedOn,
    // Desktop leaves stretched ones to bar
    cardsOf: (dayKey, isMobile) =>
      entriesOf(dayKey, CalendarKinds.Event).filter((entry) => isMobile || isSingleDay(entry)),
  }
}
