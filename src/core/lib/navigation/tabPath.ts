// Relative for next config
import { TAB_QUERY, TAB_ROUTES, type TabSurface } from '../../../declarations/navigation/tabRoutes'

/**
 * Address split at its tab
 * @typedef {Object} TabPath
 * @property {string} base - Page without tab
 * @property {string} [tab] - Tab named by the address
 */

export interface TabPath {
  base: string
  tab?: string
}

const segmentsOf = (path: string): string[] => path.split('/').filter(Boolean)

const fits = (pattern: string[], segments: string[]): boolean =>
  pattern.length === segments.length &&
  pattern.every((part, index) => part.startsWith(':') || part === segments[index])

/**
 * Read an address of one surface
 * @param {TabSurface} surface - Tabbed page
 * @param {string} pathname - Address
 * @return {TabPath | null} - Null on another page
 */

export const matchTabPath = (surface: TabSurface, pathname: string): TabPath | null => {
  const { base, tabs } = TAB_ROUTES[surface]
  const pattern = segmentsOf(base)
  const segments = segmentsOf(pathname)
  const last = segments.at(-1) ?? ''
  const isTabbed = (tabs as readonly string[]).includes(last)

  if (isTabbed && fits(pattern, segments.slice(0, -1))) {
    return { base: `/${segments.slice(0, -1).join('/')}`, tab: last }
  }

  return fits(pattern, segments) ? { base: pathname } : null
}

/**
 * Find the tab of any address
 * @param {string} pathname - Address
 * @return {TabPath | null} - Null without tab segment
 */

export const findTabPath = (pathname: string): TabPath | null => {
  for (const surface of Object.keys(TAB_ROUTES) as TabSurface[]) {
    const match = matchTabPath(surface, pathname)
    if (match?.tab) return match
  }

  return null
}

/**
 * Tab shown by any address
 * @param {string} pathname - Address
 * @param {{ get: (key: string) => string | null }} query - Former query form
 * @return {string} - Empty without tab
 */

export const openTab = (pathname: string, query: { get: (key: string) => string | null }): string =>
  findTabPath(pathname)?.tab ?? query.get(TAB_QUERY) ?? ''

/**
 * Page address without tab
 * @param {string} pathname - Address
 * @return {string} - Page identity
 */

export const pagePath = (pathname: string): string => findTabPath(pathname)?.base ?? pathname

/**
 * Address of one tab
 * @param {string} base - Page address
 * @param {string} tab - Tab identifier
 * @return {string} - Shareable path
 */

export const tabHref = (base: string, tab: string): string => `${base}/${tab}`

/**
 * Serve tab addresses with their page
 * @return {{ source: string, destination: string }[]} - Next rewrites
 */

export const tabRewrites = (): { source: string; destination: string }[] =>
  Object.values(TAB_ROUTES).map(({ base, tabs }) => ({
    source: `${base}/:tab(${tabs.join('|')})`,
    destination: base,
  }))
