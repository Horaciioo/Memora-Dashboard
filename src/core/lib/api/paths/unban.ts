/**
 * API paths of the unban feature
 * @type {object}
 */

export const UNBAN_ROUTES = {
  // Unban
  unbanRequests: '/api/unban/requests',
  /**
   * Unban request path
   * @param id - Entity ID
   * @return - Route path
   */

  unbanRequest: (id: string) => `/api/unban/requests/${id}`,
  /**
   * Unban request action path
   * @param id - Entity ID
   * @param action - Action key
   * @return - Route path
   */

  unbanRequestAction: (id: string, action: string) => `/api/unban/requests/${id}/${action}`,
  unbanForm: '/api/unban/form',
  unbanFormPublish: '/api/unban/form/publish',
  unbanFormVersions: '/api/unban/form/versions',
  /**
   * Unban public path
   * @param slug - Form slug
   * @return - Route path
   */

  unbanPublic: (slug: string) => `/api/unban/public/${slug}`,
  /**
   * Unban discord path
   * @param slug - Form slug
   * @return - Route path
   */

  unbanDiscord: (slug: string) => `/api/unban/public/${slug}/discord`,
  /**
   * Unban submit path
   * @param slug - Form slug
   * @return - Route path
   */

  unbanSubmit: (slug: string) => `/api/unban/public/${slug}/submit`,
} as const
