import { DATE_LOCALE } from '@/declarations/ui/dates'

// Native local-time day arithmetic

// Grids always start on Monday
const WEEK_START = 1

// Days in a week
const WEEK_LENGTH = 7
const MONTH_GRID_LENGTH = 42

/**
 * Pad a number to two digits
 * @param {number} value - Number to pad
 * @return {string} - Padded number
 */

const pad = (value: number): string => String(value).padStart(2, '0')

/**
 * Day key as local date
 * @param {Date | string} value - Day key
 * @return {Date} - Local date
 */

export const parseDay = (value: Date | string): Date => {
  if (value instanceof Date) return new Date(value.getTime())

  // Bare day key is local midnight
  const dayKey = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (dayKey) return new Date(Number(dayKey[1]), Number(dayKey[2]) - 1, Number(dayKey[3]))

  return new Date(value)
}

/**
 * Moment as local day key
 * @param {Date | string} value - Moment to read
 * @return {string} - ISO day
 */

export const formatDayKey = (value: Date | string): string => {
  const date = parseDay(value)

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/**
 * Move a date by whole days
 * @param {Date} date - Starting date
 * @param {number} amount - Days to add
 * @return {Date} - Moved date
 */

export const addDays = (date: Date, amount: number): Date => {
  const moved = new Date(date.getTime())
  moved.setDate(moved.getDate() + amount)

  return moved
}

/**
 * Move a date by whole months
 * @param {Date} date - Starting date
 * @param {number} amount - Months to add
 * @return {Date} - Moved date
 */

export const addMonths = (date: Date, amount: number): Date => {
  const dayOfMonth = date.getDate()
  const moved = new Date(date.getTime())

  // First day avoids the February overflow
  moved.setDate(1)
  moved.setMonth(moved.getMonth() + amount)

  const lastDay = new Date(moved.getFullYear(), moved.getMonth() + 1, 0).getDate()
  moved.setDate(Math.min(dayOfMonth, lastDay))

  return moved
}

/**
 * First day of a month
 * @param {Date} date - Date inside the month
 * @return {Date} - First day
 */

export const startOfMonth = (date: Date): Date => new Date(date.getFullYear(), date.getMonth(), 1)

/**
 * Week Monday of a date
 * @param {Date} date - Date inside the week
 * @return {Date} - Monday of that week
 */

export const startOfWeek = (date: Date): Date => {
  const weekday = date.getDay()

  // Sunday reads as 0
  const offset = (weekday - WEEK_START + WEEK_LENGTH) % WEEK_LENGTH

  return startOfDay(addDays(date, -offset))
}

/**
 * First moment of a day
 * @param {Date} date - Day to read
 * @return {Date} - Midnight
 */

export const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate())

/**
 * Last moment of a day
 * @param {Date} date - Day to read
 * @return {Date} - Last millisecond
 */

export const endOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999)

/**
 * Set the time of day
 * @param {Date} date - Day to set
 * @param {number} hour - Hour of the day
 * @param {number} [minute] - Minute of the hour
 * @return {Date} - Moment on that day
 */

export const atTime = (date: Date, hour: number, minute = 0): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute, 0, 0)

/**
 * Moments on same local day
 * @param {Date} left - First moment
 * @param {Date} right - Second moment
 * @return {boolean} - Same day
 */

export const isSameDay = (left: Date, right: Date): boolean =>
  left.getFullYear() === right.getFullYear() &&
  left.getMonth() === right.getMonth() &&
  left.getDate() === right.getDate()

/**
 * Grid days for a month
 * @type {number}
 */

export const MONTH_GRID_DAYS = MONTH_GRID_LENGTH

/**
 * Grid days for a week
 * @type {number}
 */

export const WEEK_GRID_DAYS = WEEK_LENGTH

/**
 * Days the planning lists at once
 * @type {number}
 */

export const AGENDA_GRID_DAYS = 28

/**
 * Days a three day view draws
 * @type {number}
 */

export const THREE_DAYS_GRID = 3

/**
 * Month & year of date
 * @param {Date} date - Date to name
 * @param {'long' | 'short'} [month] - Month spelling
 * @return {string} - Month & year
 */

export const monthLabel = (date: Date, month: 'long' | 'short' = 'long'): string =>
  date.toLocaleDateString(DATE_LOCALE, { month, year: 'numeric' })

/**
 * Short month & day
 * @param {Date} date - Date to name
 * @param {boolean} [withYear] - Append the year
 * @return {string} - Day & month
 */

export const dayMonthLabel = (date: Date, withYear = false): string =>
  date.toLocaleDateString(DATE_LOCALE, {
    day: 'numeric',
    month: 'short',
    ...(withYear ? { year: 'numeric' } : {}),
  })

/**
 * Read the time of a moment
 * @param {Date} date - Moment to read
 * @return {string} - Hours & minutes
 */

export const timeLabel = (date: Date): string => `${pad(date.getHours())}:${pad(date.getMinutes())}`

/**
 * Short month name of a date
 * @param {Date} date - Date to name
 * @return {string} - Abbreviated month
 */

export const shortMonthLabel = (date: Date): string =>
  date.toLocaleDateString(DATE_LOCALE, { month: 'short' }).replace('.', '')
