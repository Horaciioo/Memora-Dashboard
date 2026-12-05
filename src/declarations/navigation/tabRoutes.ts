/**
 * Pages whose tabs own an address
 * @type {Record<string, { base: string, tabs: readonly string[] }>}
 */

export const TAB_ROUTES = {
  academy: { base: '/academy', tabs: ['sessions', 'history'] },
  session: {
    base: '/academy/:id',
    tabs: ['overview', 'juniors', 'presences', 'calendar', 'glossary', 'admin', 'logs'],
  },
  junior: {
    base: '/academy/:id/:juniorId',
    tabs: ['overview', 'sheet', 'presences', 'progress', 'objectives', 'notes', 'admin', 'logs'],
  },
  recruitments: { base: '/recruitments', tabs: ['sessions', 'history'] },
  recruitment: {
    base: '/recruitments/:id',
    tabs: ['me', 'overview', 'instructions', 'candidates', 'calendar', 'results', 'admin', 'logs'],
  },
  candidate: {
    base: '/recruitments/:id/:candidateId',
    tabs: ['overview', 'management', 'report', 'logs'],
  },
  member: {
    base: '/members/:id',
    tabs: [
      'overview',
      'identity',
      'notes',
      'absences',
      'socials',
      'access',
      'path',
      'admin',
      'logs',
    ],
  },
  project: {
    base: '/projects/:id',
    tabs: ['overview', 'communication', 'tasks', 'meetings', 'logs'],
  },
  meeting: { base: '/meetings/:id', tabs: ['overview', 'content', 'logs'] },
  creator: { base: '/settings/creators/:id', tabs: ['teams', 'design'] },
  preferences: {
    base: '/preferences',
    tabs: [
      'information',
      'appearance',
      'preferences',
      'notifications',
      'connections',
      'security',
      'privacy',
    ],
  },
  unbanRequest: { base: '/moderation/unban/:id', tabs: ['file', 'comments', 'history'] },
} as const satisfies Record<string, { base: string; tabs: readonly string[] }>

export type TabSurface = keyof typeof TAB_ROUTES

export type TabSlug<S extends TabSurface> = (typeof TAB_ROUTES)[S]['tabs'][number]

// Tab moved to options
export const HISTORY_TAB = 'logs'

// Former query still honoured
export const TAB_QUERY = 'tab'
