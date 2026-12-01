import { AUTH_SETTINGS } from '@/declarations/configurations/settings'
import { optionalText } from '@/utils/format/text/strings'

/**
 * Discord endpoints of sign-in
 * @type {Record<string, string>}
 */

export const DISCORD_ENDPOINTS = {
  authorize: 'https://discord.com/oauth2/authorize',
  token: 'https://discord.com/api/oauth2/token',
  user: 'https://discord.com/api/v10/users/@me',
  cdn: 'https://cdn.discordapp.com',
} as const

/**
 * Scopes asked for
 * @type {string[]}
 */

export const DISCORD_SCOPES = ['identify']

/**
 * Proof key exchange parameters
 * @type {{ method: string, verifierBytes: number, stateBytes: number }}
 */

export const DISCORD_PKCE = {
  method: 'S256',
  verifierBytes: 48,
  stateBytes: 32,
}

/**
 * Discord webhook check value
 * @type {{ signatureHeader: string, timestampHeader: string, toleranceSeconds: number, derPrefix: string }}
 */

export const DISCORD_WEBHOOK = {
  signatureHeader: 'x-signature-ed25519',
  timestampHeader: 'x-signature-timestamp',
  toleranceSeconds: 300,
  // Raw Ed25519 key header
  derPrefix: '302a300506032b6570032100',
}

/**
 * Credentials of the Discord application
 * @typedef {Object} DiscordCredentials
 * @property {string | null} clientId - Application identifier
 * @property {string | null} clientSecret - Application secret
 * @property {string | null} redirectUri - Registered callback
 */

export interface DiscordCredentials {
  clientId: string | null
  clientSecret: string | null
  redirectUri: string | null
}

/**
 * Discord application credentials
 * @type {DiscordCredentials}
 */

export const DISCORD_CREDENTIALS: DiscordCredentials = {
  clientId: optionalText(process.env.DISCORD_CLIENT_ID),
  clientSecret: optionalText(process.env.DISCORD_CLIENT_SECRET),
  redirectUri: optionalText(process.env.DISCORD_REDIRECT_URI),
}

/**
 * Public key for webhook checks
 * @type {string | null}
 */

export const DISCORD_PUBLIC_KEY = optionalText(process.env.DISCORD_PUBLIC_KEY)

/**
 * Check the application is wired
 * @return {boolean} - Sign-in through Discord is possible
 */

export const isDiscordConfigured = (): boolean =>
  DISCORD_CREDENTIALS.clientId !== null &&
  DISCORD_CREDENTIALS.clientSecret !== null &&
  DISCORD_CREDENTIALS.redirectUri !== null

/**
 * Portrait from Discord CDN
 * @param {string} discordId - Member identifier
 * @param {string | null} avatarHash - Portrait hash
 * @return {string | null} - Portrait URL
 */

export const discordAvatarUrl = (discordId: string, avatarHash: string | null): string | null => {
  if (!avatarHash) return null

  // An animated portrait keeps its extension
  const extension = avatarHash.startsWith('a_') ? 'gif' : 'png'

  return `${DISCORD_ENDPOINTS.cdn}/avatars/${discordId}/${avatarHash}.${extension}?size=${AUTH_SETTINGS.avatarSize}`
}

/**
 * Profile banner from Discord CDN
 * @param {string} discordId - Member identifier
 * @param {string | null} bannerHash - Banner hash
 * @return {string | null} - Banner URL
 */

export const discordBannerUrl = (discordId: string, bannerHash: string | null): string | null =>
  bannerHash
    ? `${DISCORD_ENDPOINTS.cdn}/banners/${discordId}/${bannerHash}.png?size=${AUTH_SETTINGS.bannerSize}`
    : null
