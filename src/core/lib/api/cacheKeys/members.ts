/**
 * Cache keys of the members feature
 * @type {object}
 */

export const MEMBERS_CACHE_KEYS = {
  // Members
  /**
   * Members key
   * @return - Cache key
   */

  members: () => 'members',
  /**
   * Member key
   * @param id - Entity ID
   * @return - Cache key
   */

  member: (id: string) => `member:${id}`,
  /**
   * Teams key
   * @return - Cache key
   */

  teams: () => 'teams',
  /**
   * Access key
   * @return - Cache key
   */

  access: () => 'access',
  /**
   * Profile key
   * @return - Cache key
   */

  profile: () => 'profile',
} as const
