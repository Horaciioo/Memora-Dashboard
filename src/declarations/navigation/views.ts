// The four faces of the rail
export const NavigationViews = {
  Junior: 'JUNIOR',
  Moderation: 'MODERATION',
  Lead: 'LEAD',
  Administration: 'ADMINISTRATION',
} as const

/**
 * Rail view name
 * @type {(typeof NavigationViews)[keyof typeof NavigationViews]}
 */

export type NavigationViewName = (typeof NavigationViews)[keyof typeof NavigationViews]

/**
 * Views
 * @type {NavigationViewName[]}
 */

export const NAVIGATION_VIEW_ORDER: NavigationViewName[] = [
  NavigationViews.Junior,
  NavigationViews.Moderation,
  NavigationViews.Lead,
  NavigationViews.Administration,
]

/**
 * Depth of a view
 * @param {NavigationViewName} view - Rail view
 * @return {number} - Depth
 */

export const viewDepth = (view: NavigationViewName): number => NAVIGATION_VIEW_ORDER.indexOf(view)

/**
 * Check a raw view
 * @param {string | undefined} candidate - Raw value
 * @return {boolean} - Known view
 */

export const isNavigationView = (candidate: string | undefined): candidate is NavigationViewName =>
  candidate !== undefined && NAVIGATION_VIEW_ORDER.includes(candidate as NavigationViewName)

/**
 * Walk the reachable views in order
 * @param {NavigationViewName} view - View on screen
 * @param {NavigationViewName[]} available - Views the member may switch between
 * @return {NavigationViewName} - View the switch lands on
 */

export const nextNavigationView = (
  view: NavigationViewName,
  available: NavigationViewName[]
): NavigationViewName =>
  available.length === 0 ? view : available[(available.indexOf(view) + 1) % available.length]
