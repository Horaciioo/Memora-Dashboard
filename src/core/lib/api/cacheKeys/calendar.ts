/**
 * Cache keys of the calendar feature
 * @type {object}
 */

export const CALENDAR_CACHE_KEYS = {
  // Absences
  /**
   * Absences key
   * @return - Cache key
   */

  absences: () => 'absences',
  // Calendar
  /**
   * Calendar key
   * @param from - Range start
   * @param to - Range end
   * @return - Cache key
   */

  calendar: (from: string, to: string) => `calendar:${from}:${to}`,
} as const
