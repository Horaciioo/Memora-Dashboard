/**
 * API paths of the members feature
 * @type {object}
 */

export const MEMBERS_ROUTES = {
  // Members
  members: '/api/members',
  /**
   * Member path
   * @param id - Entity ID
   * @return - Route path
   */

  member: (id: string) => `/api/members/${id}`,
  /**
   * Member notes path
   * @param id - Entity ID
   * @return - Route path
   */

  memberNotes: (id: string) => `/api/members/${id}/notes`,
  /**
   * Member absences path
   * @param id - Entity ID
   * @return - Route path
   */

  memberAbsences: (id: string) => `/api/members/${id}/absences`,
  /**
   * Handle lookup path
   * @param networkId - Network ID
   * @param handle - Account handle
   * @return - Route path
   */

  handleLookup: (networkId: string, handle: string) =>
    `/api/socials/verification?network=${encodeURIComponent(networkId)}&handle=${encodeURIComponent(handle)}`,
  /**
   * Member socials path
   * @param id - Entity ID
   * @return - Route path
   */

  memberSocials: (id: string) => `/api/members/${id}/socials`,
  /**
   * Social path
   * @param id - Entity ID
   * @return - Route path
   */

  social: (id: string) => `/api/socials/${id}`,
  /**
   * Member admin path
   * @param id - Entity ID
   * @return - Route path
   */

  memberAdmin: (id: string) => `/api/members/${id}/admin`,
  // Member admin
  participations: '/api/participations',
  /**
   * Member freeze path
   * @param id - Entity ID
   * @return - Route path
   */

  memberFreeze: (id: string) => `/api/members/${id}/admin/freeze`,
  membersDerank: '/api/members/derank',
  /**
   * Member departure path
   * @param id - Entity ID
   * @return - Route path
   */

  memberDeparture: (id: string) => `/api/members/${id}/admin/departure`,
  /**
   * Member suspension path
   * @param id - Entity ID
   * @return - Route path
   */

  memberSuspension: (id: string) => `/api/members/${id}/admin/suspension`,
  /**
   * Member access path
   * @param id - Entity ID
   * @return - Route path
   */

  memberAccess: (id: string) => `/api/members/${id}/access`,
  // Departures
  /**
   * Departure path
   * @param id - Entity ID
   * @return - Route path
   */

  departure: (id: string) => `/api/departures/${id}`,
  departuresMerge: '/api/departures/merge',
  access: '/api/access',
  accessStream: '/api/access/stream',
  accessFunctions: '/api/access/functions',
  /**
   * Access function path
   * @param id - Entity ID
   * @return - Route path
   */

  accessFunction: (id: string) => `/api/access/functions/${id}`,
  accessMembers: '/api/access/members',
  accessSimulation: '/api/access/simulation',
  mentionable: '/api/mentionable',
} as const
