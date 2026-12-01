import { systemFailure } from '@/core/lib/errors'
import { logger } from '@/core/lib/logger'
import { arePlainSecretsAllowed } from '@/declarations/system/infrastructure/environments'

/**
 * Cipher the application encrypts secrets with
 * @typedef {Object} SecretCipher
 * @property {(value: string) => string} encrypt - Encrypt one value
 * @property {(value: string) => string} decrypt - Decrypt one value
 */

export interface SecretCipher {
  encrypt: (value: string) => string
  decrypt: (value: string) => string
}

// Prefixes tell stored value apart
const ENCRYPTED_PREFIX = 'enc:'
const PLAIN_PREFIX = 'plain:'

// Shared across bundles
const globalForCipher = globalThis as unknown as { secretCipher?: SecretCipher | null }

const currentCipher = (): SecretCipher | null => globalForCipher.secretCipher ?? null

let warned = false

/**
 * Bind cipher after manager loads
 * @param {SecretCipher} implementation - Cipher
 * @return {void}
 */

export const bindSecretCipher = (implementation: SecretCipher): void => {
  globalForCipher.secretCipher = implementation
}

/**
 * Drop the cipher
 * @return {void}
 */

export const unbindSecretCipher = (): void => {
  globalForCipher.secretCipher = null
}

/**
 * Whether stored secrets are protected
 * @return {boolean} - Cipher available
 */

export const isEncryptionActive = (): boolean => currentCipher() !== null

/**
 * Protect secret before database
 * @param {string} value - Clear value
 * @return {string} - Stored value
 */

export const encryptSecret = (value: string): string => {
  const cipher = currentCipher()
  if (cipher) return `${ENCRYPTED_PREFIX}${cipher.encrypt(value)}`

  // Outside dev missing key refuses write
  if (!arePlainSecretsAllowed()) {
    logger.error('[crypto] encryption is off, a secret was refused rather than stored in clear')

    throw systemFailure()
  }

  // Said once per process
  if (!warned) {
    warned = true
    logger.warn('[crypto] encryption is off, secrets are stored in clear')
  }

  return `${PLAIN_PREFIX}${value}`
}

/**
 * Read stored secret any written form
 * @param {string} stored - Stored value
 * @return {string | null} - Clear value
 */

export const decryptSecret = (stored: string): string | null => {
  if (stored.startsWith(PLAIN_PREFIX)) return stored.slice(PLAIN_PREFIX.length)

  // Old row without encryption marker
  if (!stored.startsWith(ENCRYPTED_PREFIX)) return stored

  const payload = stored.slice(ENCRYPTED_PREFIX.length)

  // Value under a gone key lost
  const cipher = currentCipher()
  if (!cipher) {
    logger.warn('[crypto] an encrypted secret was read without a cipher')

    return null
  }

  try {
    return cipher.decrypt(payload)
  } catch {
    return null
  }
}

/**
 * Protect optional column before database
 * @param {string | null | undefined} value - Clear value
 * @return {string | null} - Stored value
 */

export const encryptField = (value: string | null | undefined): string | null => {
  if (value === null || value === undefined || value.length === 0) return null

  return encryptSecret(value)
}

/**
 * Optional column any written form
 * @param {string | null} stored - Stored value
 * @return {string | null} - Clear value
 */

export const decryptField = (stored: string | null): string | null => {
  if (stored === null || stored.length === 0) return null

  return decryptSecret(stored)
}
