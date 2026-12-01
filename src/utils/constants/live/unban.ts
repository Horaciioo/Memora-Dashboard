/**
 * Where a request stands
 * @type {Record<string, string>}
 */

export const UnbanStatuses = {
  Pending: 'PENDING',
  InReview: 'IN_REVIEW',
  Accepted: 'ACCEPTED',
  Refused: 'REFUSED',
} as const

export type UnbanStatusName = (typeof UnbanStatuses)[keyof typeof UnbanStatuses]

/**
 * Kinds of question a form asks
 * @type {Record<string, string>}
 */

export const UnbanQuestionTypes = {
  ShortText: 'SHORT_TEXT',
  LongText: 'LONG_TEXT',
  SingleChoice: 'SINGLE_CHOICE',
  MultipleChoice: 'MULTIPLE_CHOICE',
  Dropdown: 'DROPDOWN',
  Scale: 'SCALE',
  Date: 'DATE',
} as const

export type UnbanQuestionTypeName = (typeof UnbanQuestionTypes)[keyof typeof UnbanQuestionTypes]

/**
 * Public Déban feature switch
 * @type {string}
 */

export const UNBAN_INTAKE_FEATURE = 'unban.intake'

/**
 * Shape of a request reference
 * @type {Record<string, number | string>}
 */

export const UNBAN_TOKEN = {
  referencePrefix: 'DB-',
  referenceLength: 5,
  // No 0
  referenceAlphabet: '23456789ABCDEFGHJKLMNPQRSTUVWXYZ',
  referenceAttempts: 5,
} as const

/**
 * Fields the public form carries
 * @type {Record<string, string>}
 */

export const UNBAN_FORM_FIELDS = {
  fillToken: 'fillToken',
  // A bait only a robot fills
  trap: 'website',
  discordId: 'discordId',
  discordName: 'discordName',
  email: 'email',
} as const

/**
 * Public form cut into steps
 * @type {{ maxShort: number }}
 */

export const UNBAN_STEP = { maxShort: 3 } as const
