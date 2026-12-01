import calendar from '@/configurations/system/calendar.json'
import { readBoolean, readInteger } from '@/declarations/configurations/readers'

const dayEndHour = readInteger(calendar.dayEndHour, {
  path: 'system/calendar.dayEndHour',
  fallback: 23,
  min: 1,
  max: 23,
})

/**
 * Calendar bounds
 * @type {{ dayStartHour: number, dayEndHour: number, maxEntriesPerDay: number, rollCallReminderLeadDays: number, rollCallReminderHour: number, rollCallAnswerDays: number, rollCallResponsesShared: boolean }}
 */

export const CALENDAR_SETTINGS = {
  dayEndHour,
  dayStartHour: readInteger(calendar.dayStartHour, {
    path: 'system/calendar.dayStartHour',
    fallback: 7,
    min: 0,
    max: dayEndHour,
  }),
  maxEntriesPerDay: readInteger(calendar.maxEntriesPerDay, {
    path: 'system/calendar.maxEntriesPerDay',
    fallback: 3,
    min: 1,
  }),
  maxEntriesPerDayMobile: readInteger(calendar.maxEntriesPerDayMobile, {
    path: 'system/calendar.maxEntriesPerDayMobile',
    fallback: 4,
    min: 1,
  }),
  rollCallReminderLeadDays: readInteger(calendar.rollCallReminderLeadDays, {
    path: 'system/calendar.rollCallReminderLeadDays',
    fallback: 1,
    min: 0,
  }),
  rollCallReminderHour: readInteger(calendar.rollCallReminderHour, {
    path: 'system/calendar.rollCallReminderHour',
    fallback: 18,
    min: 0,
    max: 23,
  }),
  // Days a member may still answer
  rollCallAnswerDays: readInteger(calendar.rollCallAnswerDays, {
    path: 'system/calendar.rollCallAnswerDays',
    fallback: 5,
    min: 1,
  }),
  rollCallResponsesShared: readBoolean(calendar.rollCallResponsesShared, {
    path: 'system/calendar.rollCallResponsesShared',
    fallback: false,
  }),
  // Pointer snap
  stepMinutes: readInteger(calendar.stepMinutes, {
    path: 'system/calendar.stepMinutes',
    fallback: 15,
    min: 5,
    max: 60,
  }),
  // One grid row
  rowMinutes: readInteger(calendar.rowMinutes, {
    path: 'system/calendar.rowMinutes',
    fallback: 60,
    min: 15,
    max: 120,
  }),
  // Click-created length
  defaultDurationMinutes: readInteger(calendar.defaultDurationMinutes, {
    path: 'system/calendar.defaultDurationMinutes',
    fallback: 60,
    min: 5,
  }),
}
