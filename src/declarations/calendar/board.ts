import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import type { CalendarUnit } from '@/utils/format/domains/calendar'

// Slot id pairs day & hour
export const SLOT_SEPARATOR = '|'

// Fields a selection rewrites at once
export const BULK_FIELD_NAMES = ['kind', 'templateId', 'accountId', 'visibility', 'youtuberId']

// Grid readable span
export const CALENDAR_UNITS: { value: CalendarUnit; label: string }[] = [
  { value: 'day', label: CALENDAR_COPY.day },
  { value: 'threeDays', label: CALENDAR_COPY.threeDays },
  { value: 'week', label: CALENDAR_COPY.week },
  { value: 'month', label: CALENDAR_COPY.month },
  { value: 'agenda', label: CALENDAR_COPY.agenda },
]

// Views in phone list order
export const CALENDAR_MOBILE_UNITS: { value: CalendarUnit; label: string }[] = [
  { value: 'agenda', label: CALENDAR_COPY.agenda },
  { value: 'day', label: CALENDAR_COPY.day },
  { value: 'threeDays', label: CALENDAR_COPY.threeDays },
  { value: 'week', label: CALENDAR_COPY.week },
  { value: 'month', label: CALENDAR_COPY.month },
]

// Widest month zone title
export const MONTH_ZONE_TITLE_CAP = '5rem'
