/**
 * Cache keys of the recruitment feature
 * @type {object}
 */

export const RECRUITMENT_CACHE_KEYS = {
  /**
   * Recruitments key
   * @return - Cache key
   */

  recruitments: () => 'recruitments',
  /**
   * Recruitment key
   * @param id - Entity ID
   * @return - Cache key
   */

  recruitment: (id: string) => `recruitment:${id}`,
} as const
