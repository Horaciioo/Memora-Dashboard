/**
 * API paths of the auth feature
 * @type {object}
 */

export const AUTH_ROUTES = {
  // Authentication
  signInWithDiscord: '/api/login/discord',
  welcomeConfirm: '/api/welcome/confirm',
  welcomePseudo: '/api/welcome/pseudo',
  /**
   * Welcome discord path
   * @param token - Access token
   * @return - Route path
   */

  welcomeDiscord: (token: string) => `/api/welcome/${token}/discord`,
  /**
   * Identity escalation path
   * @param id - Entity ID
   * @return - Route path
   */

  identityEscalation: (id: string) => `/api/identity/${id}`,
  /**
   * Identity preview path
   * @param id - Entity ID
   * @return - Route path
   */

  identityPreview: (id: string) => `/api/identity/${id}/preview`,
  /**
   * Identity resolve path
   * @param id - Entity ID
   * @return - Route path
   */

  identityResolve: (id: string) => `/api/identity/${id}/resolve`,
  discordCallback: '/api/login/discord/callback',
  // Platform links
  twitchLink: '/api/login/twitch',
  youtubeLink: '/api/login/youtube',
  twoFactor: '/api/two-factor',
  twoFactorSeal: '/api/two-factor/seal',
} as const
