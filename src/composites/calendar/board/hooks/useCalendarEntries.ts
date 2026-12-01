import { useEffect, useMemo } from 'react'

import type { CalendarFilters } from '@/composites/calendar/board/hooks/useCalendarFilters'
import type { CalendarPeriod } from '@/composites/calendar/board/hooks/useCalendarPeriod'
import type { CalendarCollection } from '@/core/hooks/data/work/useCalendar'
import { boardLayout } from '@/core/lib/calendar/boardLayout'
import { createDayIndex } from '@/core/lib/calendar/dayIndex'
import { filterEntries, selectedEntries } from '@/core/lib/calendar/entryFilter'
import { groupOpenSlots } from '@/core/lib/calendar/slotRanges'

interface EntriesContext {
  calendar: CalendarCollection
  filters: CalendarFilters
  period: CalendarPeriod
  selection: string[]
  // Entry kept whatever the filters
  focusEntryId?: string
}

/**
 * Entries on screen & their layout
 * @param {EntriesContext} context - Loaded entries & filters
 * @return {Object} - Visible entries & layout
 */

export const useCalendarEntries = ({
  calendar,
  filters,
  period,
  selection,
  focusEntryId,
}: EntriesContext) => {
  // Server sends only window on screen
  useEffect(() => {
    void calendar.load(period.range.from, period.range.to)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [period.range.from, period.range.to])

  // Switched off calendar stays out
  const filtered = useMemo(
    () =>
      filterEntries(calendar.entries, {
        focusEntryId,
        hiddenLayers: filters.hiddenLayers,
        hiddenKinds: filters.hiddenKinds,
        hiddenCreators: filters.hiddenCreators,
        search: filters.search,
      }),
    [
      calendar.entries,
      filters.hiddenLayers,
      filters.hiddenKinds,
      filters.hiddenCreators,
      filters.search,
      focusEntryId,
    ]
  )
  // Open annual slots folded into stretches
  const visible = useMemo(() => groupOpenSlots(filtered), [filtered])
  const index = useMemo(
    () => createDayIndex(period.days, visible, period.unit),
    [period.days, visible, period.unit]
  )
  const layout = useMemo(
    () => boardLayout(period.days, period.unit, index),
    [period.days, period.unit, index]
  )
  const selected = useMemo(
    () => selectedEntries(visible, selection, calendar.entries),
    [calendar.entries, selection, visible]
  )

  return { visible, index, layout, selected }
}
