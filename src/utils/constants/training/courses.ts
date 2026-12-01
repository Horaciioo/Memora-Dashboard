/**
 * Lifecycle of a member's attendance on one training
 * @type {Record<string, string>}
 */

export const TrainingStatuses = {
  NotStarted: 'NOT_STARTED',
  InProgress: 'IN_PROGRESS',
  Done: 'DONE',
  Abandoned: 'ABANDONED',
} as const

/**
 * Kind of one training content block
 * @type {Record<string, string>}
 */

export const TrainingBlockKinds = {
  Text: 'TEXT',
  Quiz: 'QUIZ',
} as const
