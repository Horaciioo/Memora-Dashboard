/**
 * Query key for link identity failure
 * @type {string}
 */

export const INTEGRATION_ERROR_PARAM = 'error'

/**
 * Why an identity check was refused
 * @type {Record<string, string>}
 */

export const INTEGRATION_ERRORS = {
  Refused: 'refused',
  Taken: 'taken',
  NotAdmitted: 'non-admis',
} as const

export type IntegrationErrorName = (typeof INTEGRATION_ERRORS)[keyof typeof INTEGRATION_ERRORS]
