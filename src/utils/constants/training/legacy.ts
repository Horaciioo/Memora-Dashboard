/**
 * Where a Legacy track stands
 * @type {Record<string, string>}
 */

export const LegacyStatuses = {
  Running: 'RUNNING',
  Passed: 'PASSED',
  Failed: 'FAILED',
  Cancelled: 'CANCELLED',
} as const
