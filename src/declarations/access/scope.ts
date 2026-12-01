/**
 * Scopable model reach to creator
 * @type {Record<string, 'direct' | 'required' | 'relation' | 'shared'>}
 */

export const SCOPE_TARGETS = {
  // Several creators
  project: 'shared',
  task: 'shared',
  meeting: 'shared',
  team: 'direct',
  calendarEvent: 'direct',
  liveconEntry: 'direct',
  live: 'required',
  // Never without a creator
  sanctionOffense: 'required',
  recruitmentSession: 'required',
  unbanRequest: 'required',
  account: 'relation',
} as const

/**
 * Scopable model key
 * @type {keyof typeof SCOPE_TARGETS}
 */

export type ScopeTarget = keyof typeof SCOPE_TARGETS
