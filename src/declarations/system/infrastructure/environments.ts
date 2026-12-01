import { ENVIRONMENTS } from '@/types/system/infrastructure'
import type { Environment, EnvironmentManifest } from '@/types/system/infrastructure'

/**
 * Resolve running environment
 * @return {Environment} - Environment key
 */

const resolveEnvironment = (): Environment => {
  const fallback: Environment = process.env.NODE_ENV === 'development' ? 'dev' : 'main'
  const raw = process.env.APP_ENV?.trim()

  if (!raw) return fallback

  // Reject unknown branch names
  if (!(ENVIRONMENTS as readonly string[]).includes(raw)) {
    console.warn(
      `[config] APP_ENV is not a known environment (got ${raw}), falling back to ${fallback}`
    )

    return fallback
  }

  return raw as Environment
}

/**
 * Running environment
 * @type {Environment}
 */

export const APP_ENVIRONMENT = resolveEnvironment()

/**
 * First visit welcome check
 * @type {boolean}
 */

export const WELCOMES_EVERY_ACCOUNT = APP_ENVIRONMENT === 'dev' || APP_ENVIRONMENT === 'staging'

/**
 * Recap made-up check
 * @type {boolean}
 */

export const OFFERS_DEMO_RECAP = APP_ENVIRONMENT === 'dev'

/**
 * Environment manifests
 * @type {Record<Environment, EnvironmentManifest>}
 */

export const ENVIRONMENT_MANIFESTS: Record<Environment, EnvironmentManifest> = {
  dev: { label: 'development', required: [], strict: false, plainSecrets: true },
  staging: { label: 'staging', required: ['encryption'], strict: false, plainSecrets: false },
  release: { label: 'release', required: ['encryption'], strict: true, plainSecrets: false },
  main: { label: 'production', required: ['encryption'], strict: true, plainSecrets: false },
}

/**
 * Secret stored unencrypted check
 * @return {boolean} - Clear storage tolerated
 */

export const arePlainSecretsAllowed = (): boolean =>
  ENVIRONMENT_MANIFESTS[APP_ENVIRONMENT].plainSecrets
