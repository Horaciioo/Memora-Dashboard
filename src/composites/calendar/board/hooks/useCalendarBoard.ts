import { useEffect, useState } from 'react'

import { useCalendarDialogs } from '@/composites/calendar/board/hooks/useCalendarDialogs'
import { useCalendarEntries } from '@/composites/calendar/board/hooks/useCalendarEntries'
import { useCalendarFilters } from '@/composites/calendar/board/hooks/useCalendarFilters'
import { useCalendarGestures } from '@/composites/calendar/board/hooks/useCalendarGestures'
import { useCalendarPeriod } from '@/composites/calendar/board/hooks/useCalendarPeriod'
import type { CalendarBoardProps } from '@/composites/calendar/board/types'
import { useCalendar } from '@/core/hooks/data/work/useCalendar'
import { publishCalendarRail } from '@/core/hooks/interaction/calendar/useCalendarRail'
import { useIsMobileShell } from '@/core/hooks/interaction/layout/measure/useBreakpoint'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'
import { CALENDAR_SETTINGS } from '@/declarations/configurations/settings'
import { CalendarKinds } from '@/utils/constants/organisation/calendar'
import { toDayKey } from '@/utils/format/domains/calendar'
import type { CalendarEntry } from '@/types/organisation/calendar'

// Grid columns of each timed view
const TIMED_COLUMNS = {
  day: CALENDAR_STYLES.columnsDay,
  threeDays: CALENDAR_STYLES.columnsThreeDays,
  week: CALENDAR_STYLES.columnsWeek,
}

/**
 * Shared board state
 * @param {CalendarBoardProps} props - Board props
 * @return {Object} - Props with hooks & derived values
 */

export const useCalendarBoard = (props: CalendarBoardProps) => {
  const { initialEntries, youtubers = [], anchor, canManage } = props
  const { sessionId, focusEntryId, onlyLayer, startWith } = props
  const calendar = useCalendar(initialEntries, sessionId)
  const isMobile = useIsMobileShell()
  const filters = useCalendarFilters(onlyLayer, youtubers)
  const period = useCalendarPeriod(anchor, sessionId)
  // Deep link lands with detail open
  const linked = focusEntryId
    ? (initialEntries.find((row) => row.id === focusEntryId) ?? null)
    : null
  const dialogs = useCalendarDialogs(calendar.clearIssues, { linked, startWith }, canManage)
  // Day under the pointer
  const [hoverDay, setHoverDay] = useState<string | null>(null)

  const { visible, index, layout, selected } = useCalendarEntries({
    calendar,
    filters,
    period,
    selection: dialogs.selection,
    focusEntryId,
  })
  const gestures = useCalendarGestures({ calendar, period, dialogs, index, canManage, isMobile })

  const sidebar = {
    cursor: period.cursor,
    unit: period.unit,
    onPick: period.toggleDay,
    onCursor: period.setCursor,
    ...filters.sidebar,
  }

  // Sidebar holds month md up
  useEffect(() => {
    if (!sessionId) publishCalendarRail(sidebar)
  })

  useEffect(() => () => publishCalendarRail(null), [])

  // A new entry lands in view
  const revealCreated = (entry: CalendarEntry) => {
    const dayKey = toDayKey(entry.startsAt)
    period.setCursor(dayKey)
    if (
      period.unit === 'month' &&
      index.entriesOf(dayKey, CalendarKinds.Event).length >= CALENDAR_SETTINGS.maxEntriesPerDay
    ) {
      period.setUnit('day')
    }
  }

  // Both timed views share their markup
  const isTimed = ['day', 'threeDays', 'week'].includes(period.unit)

  return {
    ...props,
    canManage,
    calendar,
    isMobile,
    filters,
    period,
    dialogs,
    gestures,
    sidebar,
    visible,
    index,
    layout,
    revealCreated,
    hoverDay,
    setHoverDay,
    hoveredZones: hoverDay
      ? index.entriesOf(hoverDay, CalendarKinds.Zone).map((zone) => zone.id)
      : [],
    selected,
    isTimed,
    columns: TIMED_COLUMNS[period.unit as keyof typeof TIMED_COLUMNS],
    // Phone month lists day in sheet
    pickDay: (dayKey: string) => (isMobile ? dialogs.setPickedDay(dayKey) : period.openDay(dayKey)),
  }
}

export type CalendarBoardState = ReturnType<typeof useCalendarBoard>
