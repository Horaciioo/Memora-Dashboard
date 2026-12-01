import type { MemberRoleName, MemberStatusName } from '@/utils/constants/access/hierarchy'
import type { PermissionName } from '@/utils/constants/access/permissions'
import type {
  NavigationCondition,
  NavigationGroup,
  NavigationItem,
} from '@/declarations/navigation/types'
import { viewDepth } from '@/declarations/navigation/views'
import type { NavigationViewName } from '@/declarations/navigation/views'
import { NAVIGATION } from '@/declarations/navigation/tree'

/**
 * Read a navigation rule against the signed-in member
 * @param {NavigationCondition | undefined} condition - Rule carried by the entry
 * @param {Object} member - Signed-in member
 * @param {MemberStatusName} member.status - Membership status
 * @param {MemberRoleName} member.role - Hierarchy level
 * @return {boolean} - Entry belongs on the rail
 */

export const matchesNavigation = (
  condition: NavigationCondition | undefined,
  member: { status: MemberStatusName; role: MemberRoleName }
): boolean => {
  if (!condition) return true

  // Either list opens the entry
  return (
    (condition.statuses?.includes(member.status) ?? false) ||
    (condition.roles?.includes(member.role) ?? false)
  )
}

/**
 * Group belongs on the rail
 * @param {NavigationGroup} group - Navigation group
 * @param {NavigationViewName} view - Rail view on screen
 * @return {boolean} - Group belongs on the rail
 */

export const groupInView = (group: NavigationGroup, view: NavigationViewName): boolean =>
  viewDepth(view) >= viewDepth(group.from) && !group.hiddenIn?.includes(view)

/**
 * Entry belongs on the rail
 * @param {NavigationItem} item - Navigation entry
 * @param {NavigationGroup} group - Group holding it
 * @param {NavigationViewName} view - Rail view on screen
 * @return {boolean} - Entry belongs on the rail
 */

export const itemInView = (
  item: NavigationItem,
  group: NavigationGroup,
  view: NavigationViewName
): boolean =>
  viewDepth(view) >= viewDepth(item.from ?? group.from) && !item.hiddenIn?.includes(view)

/**
 * Nav groups reachable in a view
 * @param {NavigationViewName} view - Rail view on screen
 * @param {Object} member - Signed-in member
 * @param {MemberStatusName} member.status - Membership status
 * @param {MemberRoleName} member.role - Hierarchy level
 * @param {(permission: PermissionName) => boolean} can - Permission check
 * @param {(path: string) => boolean} [isPathOpen] - Screen is not switched off
 * @return {NavigationGroup[]} - Groups holding only their visible items
 */

export const visibleNavGroups = (
  view: NavigationViewName,
  member: { status: MemberStatusName; role: MemberRoleName } | null,
  can: (permission: PermissionName) => boolean,
  isPathOpen?: (path: string) => boolean
): NavigationGroup[] => {
  // A page reachable through two entries shows once, under the first
  const seen = new Set<string>()

  return NAVIGATION.filter((group) => groupInView(group, view))
    .map((group) => ({
      ...group,
      items: group.items
        .filter((item) => {
          const isVisible =
            itemInView(item, group, view) &&
            (!item.permission || can(item.permission)) &&
            (!item.children || item.children.some((child) => can(child.permission))) &&
            (!member || matchesNavigation(item.visibleWhen, member)) &&
            (!isPathOpen || isPathOpen(item.href))
          if (!isVisible || seen.has(item.href)) return false

          seen.add(item.href)

          return true
        })
        .map((item) =>
          item.children
            ? { ...item, children: item.children.filter((child) => can(child.permission)) }
            : item
        ),
    }))
    .filter((group) => group.items.length > 0)
}
