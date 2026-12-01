/**
 * API paths of the preferences feature
 * @type {object}
 */

export const PREFERENCES_ROUTES = {
  // Preferences
  openSessions: '/api/preferences/sessions',
  /**
   * Open session path
   * @param id - Entity ID
   * @return - Route path
   */

  openSession: (id: string) => `/api/preferences/sessions/${id}`,
  personalExport: '/api/preferences/export',
  seenRelease: '/api/preferences/changelog',
  seenGuide: '/api/preferences/guides',
  favoritePage: '/api/preferences/favorites',
  // Preferences
  mobileDock: '/api/preferences/bar',
  availability: '/api/preferences/availability',
  profile: '/api/preferences',
  displayPreferences: '/api/preferences/display',
  tourIntake: '/api/preferences/tour',
  tourHurdle: '/api/preferences/tour/difficulty',
} as const
