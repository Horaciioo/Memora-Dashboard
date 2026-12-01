import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { NAV_COPY } from '@/declarations/ui/copy/navigation/menu'

/**
 * Menu beside the calendar: its own or the classic one
 * @type {readonly { value: 'calendar' | 'classic'; label: string }[]}
 */

export const CALENDAR_RAIL_VIEWS = [
  { value: 'calendar', label: NAV_COPY.railViewCalendarShort },
  { value: 'classic', label: NAV_COPY.railViewClassicShort },
] as const

/**
 * Switches of the calendar rail: shapes drawn or calendars read
 * @type {readonly { value: 'types' | 'calendars'; label: string }[]}
 */

export const CALENDAR_RAIL_TABS = [
  { value: 'types', label: CALENDAR_COPY.sidebarTypes },
  { value: 'calendars', label: CALENDAR_COPY.sidebarLayers },
] as const

export type CalendarRailView = (typeof CALENDAR_RAIL_VIEWS)[number]['value']

export type CalendarRailTab = (typeof CALENDAR_RAIL_TABS)[number]['value']
