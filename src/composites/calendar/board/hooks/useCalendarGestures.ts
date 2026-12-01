import type { CalendarDialogs } from '@/composites/calendar/board/hooks/useCalendarDialogs'
import type { CalendarPeriod } from '@/composites/calendar/board/hooks/useCalendarPeriod'
import { useCalendarShortcuts } from '@/core/hooks/interaction/calendar/useCalendarShortcuts'
import { useDragAndDrop } from '@/core/hooks/interaction/gestures/useDragAndDrop'
import { useSwipe } from '@/core/hooks/interaction/gestures/useSwipe'
import { useSlotDraft } from '@/core/hooks/interaction/state/recruitment/useSlotDraft'
import type { CalendarCollection } from '@/core/hooks/data/work/useCalendar'
import type { DayIndex } from '@/core/lib/calendar/dayIndex'
import { draftValues, dropRange } from '@/core/lib/calendar/gestureRanges'
import { SLOT_SEPARATOR } from '@/declarations/calendar/board'
import { shiftAnchor } from '@/utils/format/domains/calendar'

interface GesturesContext {
  calendar: CalendarCollection
  period: CalendarPeriod
  dialogs: CalendarDialogs
  index: DayIndex
  canManage: boolean
  isMobile: boolean
}

/**
 * Grid gestures & keys
 * @param {GesturesContext} context - Board state the gestures act on
 * @return {Object} - Gesture props & drop state
 */

export const useCalendarGestures = ({
  calendar,
  period,
  dialogs,
  index,
  canManage,
  isMobile,
}: GesturesContext) => {
  // A swipe steps the period
  const { handlers: swipe, axisStyle } = useSwipe({
    axis: 'x',
    enabled: isMobile,
    onSwipe: (direction) =>
      period.setCursor(shiftAnchor(period.cursor, period.unit, direction === 'left' ? 1 : -1)),
  })

  useCalendarShortcuts({
    onToday: period.goToday,
    onStep: period.stepPeriod,
    onUnit: period.setUnit,
    onCreate: canManage ? () => dialogs.openForm(null) : undefined,
  })

  const { over, itemProps, containerProps } = useDragAndDrop((item, container) => {
    const entry = calendar.entries.find((row) => row.id === item.id)
    if (!entry || entry.readOnly) return

    void calendar.move(entry.id, dropRange(entry.startsAt, container))
  })

  const { covers, slotProps } = useSlotDraft((from, to) => {
    const [, fromHour] = from.split(SLOT_SEPARATOR)

    // Plain press inside period opens it
    const framed = from === to && fromHour === undefined ? index.periodAt(from) : undefined
    if (framed) return dialogs.openEntry(framed, false)

    dialogs.openForm(null, draftValues(from, to))
  }, canManage && !isMobile)

  return { swipe, axisStyle, over, itemProps, containerProps, covers, slotProps }
}
