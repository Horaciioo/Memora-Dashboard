import { ROUTES } from '@/declarations/navigation'

/**
 * Page fixed in dock middle
 * @type {string}
 */

export const DOCK_HOME_PATH = ROUTES.dashboard

/**
 * Pages beside Home until chosen
 * @type {readonly string[]}
 */

export const DOCK_DEFAULTS: readonly string[] = [ROUTES.lives, ROUTES.tasks, ROUTES.calendar]

/**
 * Pages a member cannot open
 * @type {readonly string[]}
 */

export const DOCK_FALLBACKS: readonly string[] = [
  ROUTES.calendar,
  ROUTES.absences,
  ROUTES.meetings,
  ROUTES.projects,
  ROUTES.members,
  ROUTES.changelog,
]
