import {
  AGENDA_GRID_DAYS,
  THREE_DAYS_GRID,
  MONTH_GRID_DAYS,
  WEEK_GRID_DAYS,
  addDays,
  addMonths,
  atTime,
  dayMonthLabel,
  formatDayKey,
  isSameDay,
  monthLabel,
  parseDay,
  startOfDay,
  startOfMonth,
  startOfWeek,
  timeLabel,
} from '@/utils/format/time/days'
import { capitalizeFirstLetter } from '@/utils/format/text/strings'
import { isInstantText, shiftToZone, wallToInstant } from '@/utils/format/time/zone'

/**
 * One day of a rendered grid
 * @typedef {Object} CalendarDay
 * @property {string} key - ISO day
 * @property {number} dayOfMonth - Number shown in the corner
 * @property {boolean} isCurrentMonth - Belongs to the month on screen
 * @property {boolean} isToday - Is the current day
 */

export interface CalendarDay {
  key: string
  dayOfMonth: number
  isCurrentMonth: boolean
  isToday: boolean
}

/**
 * Span the grid draws at once
 * @type {'day' | 'threeDays' | 'week' | 'month' | 'agenda'}
 */

export type CalendarUnit = 'day' | 'threeDays' | 'week' | 'month' | 'agenda'

/**
 * Read a moment on the clock of the member's zone
 * @param {Date | string} value - Moment, or a day key
 * @return {Date} - Date whose local getters read the zone
 */

const momentOf = (value: Date | string): Date =>
  isInstantText(value) ? shiftToZone(value) : parseDay(value)

// Between a title and the name it ends on, the second one on older rows
const NAME_SEPARATORS = [' - ', ', ']

/**
 * Cut the name a title ends on
 * @param {string} title - Entry title
 * @param {string} [name] - Name looked for
 * @return {string | null} - What stands before it, none when unnamed
 */

export const titleBeforeName = (title: string, name?: string): string | null => {
  const separator = NAME_SEPARATORS.find((held) => title.endsWith(`${held}${name}`))

  return name && separator ? title.slice(0, -(separator.length + name.length)) : null
}

/**
 * Write the name of a title behind a dash
 * @param {string} title - Entry title
 * @param {string} [name] - Name it may end on
 * @return {string} - Dashed title
 */

export const dashedTitle = (title: string, name?: string): string => {
  const before = titleBeforeName(title, name)

  return before === null ? title : `${before} - ${name}`
}

/**
 * Drop the name a portrait already says
 * @param {string} title - Entry title
 * @param {string} [name] - Name behind the portrait
 * @return {string} - Shorter title
 */

export const titleBesideFace = (title: string, name?: string): string =>
  titleBeforeName(title, name) || title

/**
 * Read the ISO day of a moment
 * @param {Date | string} date - Moment to read
 * @return {string} - ISO day
 */

export const toDayKey = (date: Date | string): string => formatDayKey(momentOf(date))

/**
 * Build one day of a grid
 * @param {Date} day - Day being drawn
 * @param {number} currentMonth - Month on screen
 * @param {Date} today - Current day
 * @return {CalendarDay} - Grid day
 */

const toCalendarDay = (day: Date, currentMonth: number, today: Date): CalendarDay => ({
  key: formatDayKey(day),
  dayOfMonth: day.getDate(),
  isCurrentMonth: day.getMonth() === currentMonth,
  isToday: isSameDay(day, today),
})

/**
 * Build the six week grid of one month
 * @param {string} anchor - ISO day inside the month
 * @return {CalendarDay[]} - Days in display order
 */

export const monthGrid = (anchor: string): CalendarDay[] => {
  const month = parseDay(anchor)
  const cursor = startOfWeek(startOfMonth(month))
  const today = new Date()

  // A month never spans more than six weeks
  return Array.from({ length: MONTH_GRID_DAYS }, (_, index) =>
    toCalendarDay(addDays(cursor, index), month.getMonth(), today)
  )
}

/**
 * Build the seven days of one week
 * @param {string} anchor - ISO day inside the week
 * @return {CalendarDay[]} - Days in display order
 */

export const weekGrid = (anchor: string): CalendarDay[] => {
  const start = startOfWeek(parseDay(anchor))
  const today = new Date()

  return Array.from({ length: WEEK_GRID_DAYS }, (_, index) => {
    const day = addDays(start, index)

    return { ...toCalendarDay(day, day.getMonth(), today), isCurrentMonth: true }
  })
}

/**
 * Build the single day of a day grid
 * @param {string} anchor - ISO day on screen
 * @return {CalendarDay[]} - The one day
 */

export const dayGrid = (anchor: string): CalendarDay[] => {
  const day = parseDay(anchor)

  return [{ ...toCalendarDay(day, day.getMonth(), new Date()), isCurrentMonth: true }]
}

/**
 * Build the three days a phone reads side by side
 * @param {string} anchor - ISO day opening the run
 * @return {CalendarDay[]} - Days in display order
 */

export const threeDaysGrid = (anchor: string): CalendarDay[] => {
  const start = parseDay(anchor)
  const today = new Date()

  return Array.from({ length: THREE_DAYS_GRID }, (_, index) => {
    const day = addDays(start, index)

    return { ...toCalendarDay(day, day.getMonth(), today), isCurrentMonth: true }
  })
}

/**
 * Build the run of days a planning lists
 * @param {string} anchor - ISO day the planning opens on
 * @return {CalendarDay[]} - Days in display order
 */

export const agendaGrid = (anchor: string): CalendarDay[] => {
  const start = parseDay(anchor)
  const today = new Date()

  return Array.from({ length: AGENDA_GRID_DAYS }, (_, index) => {
    const day = addDays(start, index)

    return { ...toCalendarDay(day, day.getMonth(), today), isCurrentMonth: true }
  })
}

/**
 * Build the days between two days
 * @param {string} from - First ISO day
 * @param {number} length - Days drawn
 * @return {CalendarDay[]} - Days in display order
 */

export const rangeGrid = (from: string, length: number): CalendarDay[] => {
  const start = parseDay(from)
  const today = new Date()

  return Array.from({ length }, (_, index) => {
    const day = addDays(start, index)

    return { ...toCalendarDay(day, day.getMonth(), today), isCurrentMonth: true }
  })
}

/**
 * Build the grid of one span
 * @param {string} anchor - ISO day on screen
 * @param {CalendarUnit} unit - Span being browsed
 * @return {CalendarDay[]} - Days in display order
 */

export const unitGrid = (anchor: string, unit: CalendarUnit): CalendarDay[] => {
  if (unit === 'month') return monthGrid(anchor)
  if (unit === 'agenda') return agendaGrid(anchor)
  if (unit === 'threeDays') return threeDaysGrid(anchor)

  return unit === 'week' ? weekGrid(anchor) : dayGrid(anchor)
}

/**
 * Read the weekday of a day
 * @param {string} dayKey - ISO day
 * @return {number} - Index into the weekday labels
 */

export const weekdayOf = (dayKey: string): number => (parseDay(dayKey).getDay() + 6) % 7

/**
 * Read the window a grid covers
 * @param {CalendarDay[]} days - Rendered days
 * @return {{ from: string, to: string }} - ISO bounds
 */

export const gridRange = (days: CalendarDay[]): { from: string; to: string } => ({
  // Bounds on the member clock
  from: wallToInstant(`${days[0].key}T00:00`).toISOString(),
  to: new Date(
    wallToInstant(
      `${formatDayKey(addDays(parseDay(days[days.length - 1].key), 1))}T00:00`
    ).getTime() - 1
  ).toISOString(),
})

/**
 * Shift an anchor by one period
 * @param {string} anchor - ISO day on screen
 * @param {CalendarUnit} unit - Period being browsed
 * @param {number} amount - Steps to move
 * @return {string} - New ISO day
 */

export const shiftAnchor = (anchor: string, unit: CalendarUnit, amount: number): string => {
  const day = parseDay(anchor)
  if (unit === 'month') return formatDayKey(addMonths(day, amount))

  const step = {
    day: 1,
    threeDays: THREE_DAYS_GRID,
    week: WEEK_GRID_DAYS,
    agenda: AGENDA_GRID_DAYS,
  }[unit]

  return formatDayKey(addDays(day, amount * step))
}

/**
 * First and last day of a spanning view
 * @param {Date} day - Anchor on screen
 * @param {'week' | 'threeDays' | 'agenda'} unit - Spanning view
 * @return {{ start: Date, end: Date }} - Bounds
 */

const rangeBounds = (day: Date, unit: Exclude<CalendarUnit, 'day' | 'month'>) => {
  const start = unit === 'week' ? startOfWeek(day) : day
  const length = { agenda: AGENDA_GRID_DAYS, threeDays: THREE_DAYS_GRID, week: WEEK_GRID_DAYS }[
    unit
  ]

  return { start, end: addDays(start, length - 1) }
}

/**
 * Title of the period on screen
 * @param {string} anchor - ISO day on screen
 * @param {CalendarUnit} unit - Period being browsed
 * @return {string} - Display title
 */

export const periodLabel = (anchor: string, unit: CalendarUnit): string => {
  const day = parseDay(anchor)

  if (unit === 'month') return monthLabel(day)
  if (unit === 'day') return dayMonthLabel(day, true)

  const { start, end } = rangeBounds(day, unit)

  return `${dayMonthLabel(start)} – ${dayMonthLabel(end, true)}`
}

/**
 * Title of the period on a narrow header
 * @param {string} anchor - ISO day on screen
 * @param {CalendarUnit} unit - Period being browsed
 * @return {string} - Short capitalised title
 */

export const shortPeriodLabel = (anchor: string, unit: CalendarUnit): string => {
  const day = parseDay(anchor)

  if (unit === 'month') return capitalizeFirstLetter(monthLabel(day, 'short'))
  if (unit === 'day') return dayMonthLabel(day, true)

  // A range drops its year to fit
  const { start, end } = rangeBounds(day, unit)

  return `${dayMonthLabel(start)} – ${dayMonthLabel(end)}`
}

/**
 * Move a moment onto another day
 * @param {string} startsAt - ISO moment being moved
 * @param {string} dayKey - ISO day it lands on
 * @return {Date} - New moment
 */

export const moveToDay = (startsAt: string, dayKey: string): Date => {
  const source = momentOf(startsAt)

  return atTime(parseDay(dayKey), source.getHours(), source.getMinutes())
}

/**
 * Move a moment onto another day and hour
 * @param {string} dayKey - ISO day it lands on
 * @param {number} hour - Hour it lands on
 * @return {Date} - New moment
 */

export const moveToSlot = (dayKey: string, hour: number): Date => atTime(parseDay(dayKey), hour)

/**
 * Read the hour of a moment
 * @param {string} date - ISO moment
 * @return {number} - Hour of the day
 */

export const hourOf = (date: string): number => momentOf(date).getHours()

/**
 * Read the time of a moment
 * @param {string} date - ISO moment
 * @return {string} - Hours and minutes
 */

export const timeOf = (date: string): string => timeLabel(momentOf(date))

/**
 * Tell whether an entry is still running on one day
 * @param {string} startsAt - ISO first moment
 * @param {string | null} endsAt - ISO last moment
 * @param {string} dayKey - ISO day
 * @return {boolean} - Covers the day
 */

export const coversDay = (startsAt: string, endsAt: string | null, dayKey: string): boolean => {
  const day = startOfDay(parseDay(dayKey)).getTime()

  return (
    day >= startOfDay(momentOf(startsAt)).getTime() &&
    day <= startOfDay(momentOf(endsAt ?? startsAt)).getTime()
  )
}

/**
 * Read the last day an entry runs on
 * @param {string} startsAt - ISO first moment
 * @param {string | null} endsAt - ISO last moment
 * @return {string} - ISO day
 */

export const lastDayKey = (startsAt: string, endsAt: string | null): string =>
  toDayKey(endsAt ?? startsAt)

/**
 * Read the moment one slot ends on
 * @param {string} dayKey - ISO day
 * @param {number} hour - Hour of the day
 * @return {Date} - End of the slot
 */

export const slotEnd = (dayKey: string, hour: number): Date => atTime(parseDay(dayKey), hour + 1)

/**
 * Read the whole day as a moment pair
 * @param {string} dayKey - ISO day
 * @param {number} startHour - First hour drawn
 * @param {number} endHour - Last hour drawn
 * @return {{ startsAt: Date, endsAt: Date }} - Day bounds
 */

export const dayBounds = (
  dayKey: string,
  startHour: number,
  endHour: number
): { startsAt: Date; endsAt: Date } => {
  const day = parseDay(dayKey)

  return {
    startsAt: atTime(day, startHour),
    endsAt: new Date(atTime(day, endHour).getTime() + 3_599_999),
  }
}

/**
 * Order two grid keys
 * @param {string} first - Key the pointer went down on
 * @param {string} second - Key the pointer stopped on
 * @return {[string, string]} - Keys in reading order
 */

export const orderKeys = (first: string, second: string): [string, string] =>
  first <= second ? [first, second] : [second, first]

/**
 * Turn a moment into the value a datetime field reads
 * @param {Date} date - Moment to write
 * @return {string} - Field value
 */

export const toFieldValue = (date: Date): string => `${formatDayKey(date)}T${timeLabel(date)}`

/**
 * Minute of the day
 * @param {Date | string} date - Moment
 * @return {number} - Minutes since midnight
 */

export const minuteOfDay = (date: Date | string): number => {
  const parsed = momentOf(date)

  return parsed.getHours() * 60 + parsed.getMinutes()
}

/**
 * Moment on a day
 * @param {string} dayKey - ISO day
 * @param {number} minute - Minutes since midnight
 * @return {Date} - Local moment
 */

export const atMinute = (dayKey: string, minute: number): Date =>
  atTime(parseDay(dayKey), Math.floor(minute / 60), minute % 60)

/**
 * Minutes an entry covers on a day
 * @param {string} startsAt - ISO start
 * @param {string | null} endsAt - ISO end
 * @param {string} dayKey - ISO day
 * @param {number} fallbackMinutes - Length without end
 * @return {{ startMinute: number, endMinute: number }} - Clipped to the day
 */

export const spanOnDay = (
  startsAt: string,
  endsAt: string | null,
  dayKey: string,
  fallbackMinutes: number
): { startMinute: number; endMinute: number } => {
  const startMinute = toDayKey(startsAt) < dayKey ? 0 : minuteOfDay(startsAt)
  const endMinute = !endsAt
    ? startMinute + fallbackMinutes
    : toDayKey(endsAt) > dayKey
      ? 24 * 60
      : minuteOfDay(endsAt)

  return { startMinute, endMinute: Math.max(endMinute, startMinute + 1) }
}

/**
 * Hours label of a span
 * @param {number} startMinute - Opening minute
 * @param {number} endMinute - Closing minute
 * @return {string} - HH:MM – HH:MM
 */

export const minutesLabel = (startMinute: number, endMinute: number): string =>
  `${minuteLabel(startMinute)} – ${minuteLabel(endMinute)}`

/**
 * Clock label of a minute
 * @param {number} minute - Minutes since midnight
 * @return {string} - HH:MM
 */

export const minuteLabel = (minute: number): string =>
  `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`
