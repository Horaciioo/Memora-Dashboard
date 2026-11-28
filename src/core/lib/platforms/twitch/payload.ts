/**
 * Nested object of a payload
 * @param {Record<string, unknown>} payload - Payload
 * @param {string} key - Field
 * @return {Record<string, unknown>} - Object or empty
 */

export const child = (payload: Record<string, unknown>, key: string): Record<string, unknown> => {
  const value = payload[key]

  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}
}

// Settled states of a held message
export type AutomodStatus = 'approved' | 'denied' | 'expired'

const AUTOMOD_STATUSES: AutomodStatus[] = ['approved', 'denied', 'expired']

/**
 * Status of a held message update, whatever its casing
 * @param {Record<string, unknown>} event - Event payload
 * @return {AutomodStatus | null} - Status, none when unknown
 */

export const automodStatusOf = (event: Record<string, unknown>): AutomodStatus | null => {
  const status = typeof event.status === 'string' ? event.status.toLowerCase() : ''

  return AUTOMOD_STATUSES.find((known) => known === status) ?? null
}
