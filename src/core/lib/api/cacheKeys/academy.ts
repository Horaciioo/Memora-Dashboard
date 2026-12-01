/**
 * Cache keys of the academy feature
 * @type {object}
 */

export const ACADEMY_CACHE_KEYS = {
  /**
   * Sessions key
   * @return - Cache key
   */

  sessions: () => 'academy:sessions',
  /**
   * Session key
   * @param id - Entity ID
   * @return - Cache key
   */

  session: (id: string) => `academy:session:${id}`,
  /**
   * Junior key
   * @param id - Entity ID
   * @return - Cache key
   */

  junior: (id: string) => `academy:junior:${id}`,
} as const
