/**
 * Cache keys of the lives feature
 * @type {object}
 */

export const LIVES_CACHE_KEYS = {
  // Lives
  /**
   * Livecon key
   * @return - Cache key
   */

  livecon: () => 'livecon',
  /**
   * Lives key
   * @return - Cache key
   */

  lives: () => 'lives',
  // Sanctions
  /**
   * Sanctions key
   * @param youtuberId - Creator ID
   * @return - Cache key
   */

  sanctions: (youtuberId: string) => `sanctions:${youtuberId}`,
} as const
