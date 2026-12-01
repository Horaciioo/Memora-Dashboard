import { createRegistry } from '@/core/lib/registry'
import { isDiscordConfigured } from '@/declarations/access/discord'
import { APP_ENVIRONMENT } from '@/declarations/system/infrastructure/environments'
import { ROUTES } from '@/declarations/navigation'
import { AUTH_COPY } from '@/declarations/ui/copy/auth'
import { ErrorCodes } from '@/utils/constants/platform/errors'
import type { AppError } from '@/core/lib/errors'
import type { Environment } from '@/types/system/infrastructure'

/**
 * Query key for sign-in failure
 * @type {string}
 */

export const SIGN_IN_ERROR_PARAM = 'error'

/**
 * Why a sign-in attempt was refused
 * @type {Record<string, string>}
 */

export const SIGN_IN_ERRORS = {
  Offline: 'offline',
  Refused: 'refused',
  Expired: 'expired',
  Unknown: 'unknown',
  Revoked: 'revoked',
  Throttled: 'throttled',
  Broken: 'broken',
} as const

export type SignInErrorName = (typeof SIGN_IN_ERRORS)[keyof typeof SIGN_IN_ERRORS]

const SIGN_IN_ERROR_MAP = {
  [SIGN_IN_ERRORS.Offline]: { label: AUTH_COPY.discordOffline },
  [SIGN_IN_ERRORS.Refused]: { label: AUTH_COPY.discordRefused },
  [SIGN_IN_ERRORS.Expired]: { label: AUTH_COPY.discordExpired },
  [SIGN_IN_ERRORS.Unknown]: { label: AUTH_COPY.unknownId },
  [SIGN_IN_ERRORS.Revoked]: { label: AUTH_COPY.revokedAccess },
  [SIGN_IN_ERRORS.Throttled]: { label: AUTH_COPY.throttled },
  [SIGN_IN_ERRORS.Broken]: { label: AUTH_COPY.broken },
} satisfies Record<SignInErrorName, { label: string }>

/**
 * Sign-in failures per member
 * @type {Registry<SignInErrorName, { label: string }>}
 */

export const SIGN_IN_ERROR_REGISTRY = createRegistry<SignInErrorName, { label: string }>(
  SIGN_IN_ERROR_MAP
)

/**
 * Sign-in destination after refusal
 * @param {AppError} error - Caught failure
 * @return {string} - Sign-in path
 */

export const signInFailure = (error: AppError): string => {
  // Throttled attempt skips flow
  const reason: SignInErrorName = SIGN_IN_ERROR_REGISTRY.has(error.message)
    ? error.message
    : error.code === ErrorCodes.RateLimited
      ? SIGN_IN_ERRORS.Throttled
      : SIGN_IN_ERRORS.Broken

  return `${ROUTES.login}?${SIGN_IN_ERROR_PARAM}=${reason}`
}

/**
 * Message of a refused attempt
 * @param {string | undefined} reason - Query value
 * @return {string | null} - Display message
 */

export const readSignInError = (reason: string | undefined): string | null => {
  if (!reason || !SIGN_IN_ERROR_REGISTRY.has(reason)) return null

  return SIGN_IN_ERROR_REGISTRY.label(reason)
}

// Exposed servers reject bare id
const FALLBACK_ENVIRONMENT: Environment = 'dev'

/**
 * Identifier form session check
 * @return {boolean} - Fallback sign-in allowed
 */

export const isIdentifierSignInAllowed = (): boolean =>
  !isDiscordConfigured() && APP_ENVIRONMENT === FALLBACK_ENVIRONMENT
