import { SLOT_SEPARATOR } from '@/declarations/calendar/board'
import { CALENDAR_SETTINGS } from '@/declarations/configurations/settings'
import type { FormValues } from '@/types/content/forms'
import { CalendarKinds } from '@/utils/constants/organisation/calendar'
import {
  dayBounds,
  moveToDay,
  moveToSlot,
  slotEnd,
  toFieldValue,
} from '@/utils/format/domains/calendar'

/**
 * Bounds of a grid drag
 * @param {string} from - Slot where the drag starts
 * @param {string} to - Slot where the drag ends
 * @return {FormValues} - Values the event form opens with
 */

export const draftValues = (from: string, to: string): FormValues => {
  const [fromDay, fromHour] = from.split(SLOT_SEPARATOR)
  const [toDay, toHour] = to.split(SLOT_SEPARATOR)
  const { dayStartHour, dayEndHour } = CALENDAR_SETTINGS

  // Slide across hours makes event
  const bounds =
    fromHour === undefined
      ? {
          startsAt: dayBounds(fromDay, dayStartHour, dayEndHour).startsAt,
          endsAt: dayBounds(toDay, dayStartHour, dayEndHour).endsAt,
          kind: fromDay === toDay ? CalendarKinds.Event : CalendarKinds.Period,
        }
      : {
          startsAt: moveToSlot(fromDay, Number(fromHour)),
          endsAt: slotEnd(fromDay, Number(toHour)),
          kind: CalendarKinds.Event,
        }

  return {
    kind: bounds.kind,
    allDay: fromHour === undefined,
    startsAt: toFieldValue(bounds.startsAt),
    endsAt: toFieldValue(bounds.endsAt),
  }
}

/**
 * Bounds of a dropped entry
 * @param {string} startsAt - Current start
 * @param {string} container - Day or slot dropped on
 * @return {ReturnType<typeof moveToDay>} - Moved bounds
 */

export const dropRange = (startsAt: string, container: string) => {
  const [dayKey, hour] = container.split(SLOT_SEPARATOR)

  return hour === undefined ? moveToDay(startsAt, dayKey) : moveToSlot(dayKey, Number(hour))
}
