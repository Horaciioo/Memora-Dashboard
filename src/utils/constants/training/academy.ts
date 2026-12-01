import type { AcademySessionStatusName } from '@/utils/constants/access/hierarchy'

/**
 * Academy periods
 * @type {Record<string, string>}
 */

export const AcademyPeriods = {
  Discovery: 'DISCOVERY',
  Practice: 'PRACTICE',
} as const

/**
 * Lifecycle of a session
 * @type {Record<string, string>}
 */

export const AcademySessionStatuses = {
  Draft: 'DRAFT',
  Open: 'OPEN',
  Running: 'RUNNING',
  Closed: 'CLOSED',
  Archived: 'ARCHIVED',
} as const

/**
 * Phases past which a session no longer moves
 * @type {AcademySessionStatusName[]}
 */

export const FINISHED_ACADEMY_SESSION_STATUSES: AcademySessionStatusName[] = [
  AcademySessionStatuses.Closed,
  AcademySessionStatuses.Archived,
]

/**
 * Outcome of a junior inside a session
 * @type {Record<string, string>}
 */

export const AcademyJuniorStatuses = {
  Active: 'ACTIVE',
  Validated: 'VALIDATED',
  Stopped: 'STOPPED',
  Resigned: 'RESIGNED',
} as const

/**
 * Broad phase of a junior's PIM
 * @type {Record<string, string>}
 */

export const AcademyStages = {
  Preparation: 'PREPARATION',
  Discovery: 'DISCOVERY',
  ReviewOne: 'REVIEW_ONE',
  Practice: 'PRACTICE',
  ReviewFinal: 'REVIEW_FINAL',
  Bonus: 'BONUS',
} as const

/**
 * Who is responsible for carrying out a timeline step
 * @type {Record<string, string>}
 */

export const StepOwners = {
  Responsable: 'RESPONSABLE',
  Referents: 'REFERENTS',
  Both: 'BOTH',
  Junior: 'JUNIOR',
} as const

/**
 * Kind of trace kept on a junior's FSI
 * @type {Record<string, string>}
 */

export const NoteKinds = {
  Positive: 'POSITIVE',
  Negative: 'NEGATIVE',
} as const

/**
 * Outcome of a junior's personal objective
 * @type {Record<string, string>}
 */

export const ObjectiveStatuses = {
  Open: 'OPEN',
  Reached: 'REACHED',
  Missed: 'MISSED',
} as const

/**
 * Outcome proposed at the end of a voice check-in
 * @type {Record<string, string>}
 */

export const ReviewAdvices = {
  Pass: 'PASS',
  Bonus: 'BONUS',
  Stop: 'STOP',
} as const

/**
 * Lifecycle of a voice check-in
 * @type {Record<string, string>}
 */

export const ReviewStatuses = {
  Draft: 'DRAFT',
  Submitted: 'SUBMITTED',
  Validated: 'VALIDATED',
  Rejected: 'REJECTED',
} as const
