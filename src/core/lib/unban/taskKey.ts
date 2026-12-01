// Prefix of home task request opens
const TASK_PREFIX = 'unban'

/**
 * Key of task request opens
 * @param {string} requestId - Request
 * @param {number} cycle - Reopening counter
 * @return {string} - Stable key
 */

export const unbanTaskKey = (requestId: string, cycle: number): string =>
  `${TASK_PREFIX}:${requestId}:${cycle}`

/**
 * System key part of request tasks
 * @param {string} requestId - Request
 * @return {string} - Fragment to look for
 */

export const unbanTaskFragment = (requestId: string): string => `:${TASK_PREFIX}:${requestId}:`
