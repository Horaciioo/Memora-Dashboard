import { DISCORD_ENDPOINTS } from '@/declarations/access/discord'
import { APP_FONTS } from '@/declarations/app'
import { TWITCH_ENDPOINTS } from '@/declarations/platforms/twitch'

/**
 * Origin of a declared URL
 * @param {string} url - Absolute URL
 * @return {string} - Origin
 */

const originOf = (url: string): string => new URL(url).origin

/**
 * Optional URL origin
 * @param {string} [url] - Absolute URL
 * @return {string[]} - Origin
 */

const optionalOrigin = (url?: string): string[] => {
  if (!url) return []

  try {
    return [new URL(url).origin]
  } catch {
    return []
  }
}

/**
 * Every origin the browser may reach
 * @type {{ images: string[], frames: string[], fonts: string[], styles: string[], connect: string[] }}
 */

const ALLOWED_ORIGINS = {
  images: [originOf(DISCORD_ENDPOINTS.cdn), originOf(TWITCH_ENDPOINTS.images)],
  // Twitch player of Mod View
  frames: [originOf(TWITCH_ENDPOINTS.player)],
  fonts: [...APP_FONTS.preconnect],
  styles: [originOf(APP_FONTS.stylesheet)],
  // Client SDK posts to Sentry ingest
  connect: optionalOrigin(process.env.NEXT_PUBLIC_SENTRY_DSN),
}

/**
 * Content security policy per request
 * @param {string} nonce - Per-request nonce
 * @param {boolean} isDevelopment - Development server running
 * @return {string} - Policy header value
 */

export const buildContentSecurityPolicy = (nonce: string, isDevelopment: boolean): string => {
  // Dev server runs refresh runtime
  const scriptSources = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    ...(isDevelopment ? ["'unsafe-eval'"] : []),
  ]

  const directives = [
    ['default-src', "'self'"],
    ['script-src', ...scriptSources],
    ['style-src', "'self'", "'unsafe-inline'", ...ALLOWED_ORIGINS.styles],
    ['img-src', "'self'", 'data:', 'blob:', ...ALLOWED_ORIGINS.images],
    ['font-src', "'self'", 'data:', ...ALLOWED_ORIGINS.fonts],
    ['connect-src', "'self'", ...ALLOWED_ORIGINS.connect],
    ['frame-src', ...ALLOWED_ORIGINS.frames],
    ['frame-ancestors', "'none'"],
    ['base-uri', "'self'"],
    ['form-action', "'self'"],
    ['object-src', "'none'"],
    ['manifest-src', "'self'"],
    // The service worker
    ['worker-src', "'self'"],
  ]

  const policy = directives.map((parts) => parts.join(' ')).join('; ')

  // Upgrade needs HTTPS deployment
  return isDevelopment ? policy : `${policy}; upgrade-insecure-requests`
}
