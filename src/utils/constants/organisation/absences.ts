/**
 * Absence review outcomes
 * @type {Record<string, string>}
 */

export const AbsenceStatuses = {
  Pending: 'PENDING',
  Approved: 'APPROVED',
  Refused: 'REFUSED',
  Cancelled: 'CANCELLED',
} as const

/**
 * How far a member steps back
 * @type {Record<string, string>}
 */

export const AbsenceKinds = {
  Partial: 'PARTIAL',
  Full: 'FULL',
} as const

/**
 * Look an absence wears
 * @type {Record<string, string>}
 */

export const AbsenceThemes = {
  Christmas: 'CHRISTMAS',
  Classic: 'CLASSIC',
} as const
