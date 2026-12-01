/**
 * API paths of the calendar feature
 * @type {object}
 */

export const CALENDAR_ROUTES = {
  // Absences
  absences: '/api/absences',
  /**
   * Absence path
   * @param id - Entity ID
   * @return - Route path
   */

  absence: (id: string) => `/api/absences/${id}`,
  // Calendar
  /**
   * Calendar path
   * @param from - Range start
   * @param to - Range end
   * @param [sessionId] - Session ID
   * @return - Route path
   */

  calendar: (from: string, to: string, sessionId?: string) =>
    `/api/calendar?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}` +
    (sessionId ? `&session=${encodeURIComponent(sessionId)}` : ''),
  calendarEntries: '/api/calendar',
  /**
   * Calendar entry path
   * @param id - Entity ID
   * @return - Route path
   */

  calendarEntry: (id: string) => `/api/calendar/${id}`,
  /**
   * Calendar entry attendance path
   * @param id - Entity ID
   * @return - Route path
   */

  calendarEntryAttendance: (id: string) => `/api/calendar/${id}/presence`,
  /**
   * Calendar entry reminder path
   * @param id - Entity ID
   * @return - Route path
   */

  calendarEntryReminder: (id: string) => `/api/calendar/${id}/presence/reminder`,
  // Calendar slots
  meetingRequests: '/api/calendar/requests',
  /**
   * Calendar slot path
   * @param id - Entity ID
   * @return - Route path
   */

  calendarSlot: (id: string) => `/api/calendar/${id}/slot`,
  /**
   * Calendar slot clear path
   * @param id - Entity ID
   * @return - Route path
   */

  calendarSlotClear: (id: string) => `/api/calendar/${id}/slot/empty`,
  /**
   * Calendar slot cancel path
   * @param id - Entity ID
   * @return - Route path
   */

  calendarSlotCancel: (id: string) => `/api/calendar/${id}/slot/cancellation`,
} as const
