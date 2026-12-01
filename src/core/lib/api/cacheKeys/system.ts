/**
 * Cache keys of the system feature
 * @type {object}
 */

export const SYSTEM_CACHE_KEYS = {
  /**
   * Reference key
   * @param section - Section key
   * @return - Cache key
   */

  reference: (section: string) => `reference:${section}`,
  /**
   * Search key
   * @param term - Search term
   * @return - Cache key
   */

  search: (term: string) => `search:${term}`,
} as const
