import type { DayIndex } from '@/core/lib/calendar/dayIndex'
import { seatRuns } from '@/core/lib/calendar/periodLanes'
import type { LanedRun } from '@/core/lib/calendar/periodLanes'
import { periodRuns } from '@/core/lib/calendar/periodRuns'
import type { PeriodRun } from '@/core/lib/calendar/periodRuns'
import { chunkDays, zoneTitleSpots } from '@/core/lib/calendar/zoneTitles'
import { CalendarKinds } from '@/utils/constants/organisation/calendar'
import type { CalendarDay, CalendarUnit } from '@/utils/format/domains/calendar'
import { lastDayKey, toDayKey } from '@/utils/format/domains/calendar'

export interface BoardLayout {
  dayRows: CalendarDay[][]
  titleSpots: ReturnType<typeof zoneTitleSpots>
  runs: PeriodRun[]
  eventBars: LanedRun[][]
}

/**
 * Grid rows & bars
 * @param {CalendarDay[]} days - Days on screen
 * @param {CalendarUnit} unit - Span browsed
 * @param {DayIndex} index - Entries by day
 * @return {BoardLayout} - Layout to draw
 */

export const boardLayout = (
  days: CalendarDay[],
  unit: CalendarUnit,
  index: DayIndex
): BoardLayout => {
  // Each zone names itself once
  const dayRows = unit === 'month' ? chunkDays(days) : [days]
  const keyRows = dayRows.map((row) => row.map((day) => day.key))
  const runsOf = (on: DayIndex['periodsOn']) =>
    periodRuns(
      keyRows,
      on,
      (entry) => toDayKey(entry.startsAt),
      (entry) => lastDayKey(entry.startsAt, entry.endsAt)
    )
  const stretchedRuns = runsOf(index.stretchedOn)

  return {
    dayRows,
    titleSpots: zoneTitleSpots(keyRows, (dayKey) => index.entriesOf(dayKey, CalendarKinds.Zone)),
    runs: runsOf(index.periodsOn),
    eventBars: dayRows.map(
      (_, row) => seatRuns(stretchedRuns.filter((run) => run.row === row)).placed
    ),
  }
}
