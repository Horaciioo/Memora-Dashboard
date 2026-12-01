import type { MaturityName } from '@/declarations/maturity/registries'
import { ROUTES } from '@/declarations/navigation/routes'
import { NAVIGATION } from '@/declarations/navigation/tree'

/**
 * Stage of pages the sidebar does not list
 * @type {Record<string, MaturityName>}
 */

const OFF_NAVIGATION_MATURITY: Record<string, MaturityName> = {
  [ROUTES.pages]: 'alpha',
}

/**
 * Lifecycle stage declared for the page a path belongs to
 * @param {string} pathname - Current path
 * @return {MaturityName | null} - Stage of the closest declared entry
 */

export const maturityOfPath = (pathname: string): MaturityName | null => {
  const match = NAVIGATION.flatMap((group) => group.items)
    .filter((item) => pathname === item.href || pathname.startsWith(`${item.href}/`))
    .sort((left, right) => right.href.length - left.href.length)[0]

  if (match) return match.maturity ?? null

  const own = Object.keys(OFF_NAVIGATION_MATURITY).find(
    (href) => pathname === href || pathname.startsWith(`${href}/`)
  )

  return own ? OFF_NAVIGATION_MATURITY[own] : null
}

/**
 * Category a path belongs to
 * @param {string} pathname - Current path
 * @return {string | null} - Label of the group holding the closest entry
 */

export const groupLabelOfPath = (pathname: string): string | null => {
  const matches = NAVIGATION.flatMap((group) =>
    group.items.map((item) => ({ href: item.href, label: group.label }))
  ).filter((entry) => pathname === entry.href || pathname.startsWith(`${entry.href}/`))

  return matches.sort((left, right) => right.href.length - left.href.length)[0]?.label ?? null
}
