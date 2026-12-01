import { NAVIGATION, ROUTES } from '@/declarations/navigation'
import type { NavigationGroup } from '@/declarations/navigation'
import { TOUR_PAGES } from '@/declarations/tour/pages'
import { DAY_MS } from '@/utils/constants/time'

/**
 * Routes a member can open
 * @param {NavigationGroup[]} groups - Groups the member sees
 * @return {string[]} - Routes
 */

export const openRoutes = (groups: NavigationGroup[]): string[] => [
  ...groups.flatMap((group) => group.items.map((item) => item.href)),
  ROUTES.preferences,
]

/**
 * Tour pages member may open
 * @param {string[]} open - Routes the member can open
 * @param {string[]} functions - Functions the member holds
 * @return {string[]} - Routes to walk through
 */

export const tourRoutes = (open: string[], functions: string[]): string[] =>
  TOUR_PAGES.filter(
    (page) =>
      open.includes(page.route) &&
      (!page.functions || page.functions.some((name) => functions.includes(name)))
  ).map((page) => page.route)

/**
 * First page still to explain
 * @param {string[]} routes - Routes to walk through
 * @param {string[]} seen - Routes already explained
 * @return {string | null} - Route or null when done
 */

export const nextRoute = (routes: string[], seen: string[]): string | null =>
  routes.find((route) => !seen.includes(route)) ?? null

/**
 * Routes rail shows during tour
 * @param {string[]} routes - Routes to walk through
 * @param {string[]} seen - Routes already explained
 * @return {string[]} - Explained pages plus the next one
 */

export const unlockedRoutes = (routes: string[], seen: string[]): string[] => {
  const next = nextRoute(routes, seen)

  return next ? [...routes.filter((route) => seen.includes(route)), next] : routes
}

/**
 * Whether account is new enough
 * @param {Date} joinedAt - When the account opened
 * @param {Date} now - Current time
 * @param {number} days - Days a member stays a newcomer
 * @return {boolean} - Newcomer
 */

export const isNewcomer = (joinedAt: Date, now: Date, days: number): boolean =>
  now.getTime() - joinedAt.getTime() <= days * DAY_MS

/**
 * Page name as rail writes
 * @param {string} route - Page route
 * @return {string} - Label
 */

export const routeLabel = (route: string): string =>
  NAVIGATION.flatMap((group) => group.items).find((item) => item.href === route)?.label ??
  TOUR_PAGES.find((page) => page.route === route)?.label ??
  route
