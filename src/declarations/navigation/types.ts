import type { MaturityName } from '@/declarations/maturity/registries'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import type { MemberRoleName, MemberStatusName } from '@/utils/constants/access/hierarchy'
import type { PermissionName } from '@/utils/constants/access/permissions'
import type { NavigationViewName } from '@/declarations/navigation/views'

/**
 * Rule showing an entry
 * @typedef {Object} NavigationCondition
 * @property {MemberStatusName[]} [statuses] - Statuses the entry is meant for
 * @property {MemberRoleName[]} [roles] - Roles the entry is meant for
 */

export interface NavigationCondition {
  statuses?: MemberStatusName[]
  roles?: MemberRoleName[]
}

/**
 * Page unfolded under an entry
 * @typedef {Object} NavigationChild
 * @property {string} href - Destination
 * @property {string} label - Display label
 * @property {PermissionName} permission - Permission needed
 */

export interface NavigationChild {
  href: string
  label: string
  permission: PermissionName
}

/**
 * Navigation entry
 * @typedef {Object} NavigationItem
 * @property {string} href - Destination
 * @property {string} label - Display label
 * @property {IconName} icon - Icon key
 * @property {NavigationViewName} [from] - Narrowest view
 * @property {NavigationViewName[]} [hiddenIn] - Views the entry is pulled from
 * @property {PermissionName} [permission] - Permission needed
 * @property {NavigationCondition} [visibleWhen] - Display rule
 * @property {MaturityName} [maturity] - Lifecycle stage shown as a tag
 * @property {boolean} [onLive] - Lights up while a live is open
 * @property {boolean} [quick] - Glyph box under the search
 * @property {NavigationChild[]} [children] - Pages unfolded beneath, the entry needs one of them
 */

export interface NavigationItem {
  href: string
  label: string
  icon: IconName
  from?: NavigationViewName
  hiddenIn?: NavigationViewName[]
  permission?: PermissionName
  visibleWhen?: NavigationCondition
  maturity?: MaturityName
  onLive?: boolean
  quick?: boolean
  children?: NavigationChild[]
}

/**
 * Navigation group
 * @typedef {Object} NavigationGroup
 * @property {string} label - Section label
 * @property {NavigationViewName} from - Narrowest view the group appears in
 * @property {NavigationViewName[]} [hiddenIn] - Views the group is pulled from
 * @property {NavigationItem[]} items - Entries
 */

export interface NavigationGroup {
  label: string
  from: NavigationViewName
  hiddenIn?: NavigationViewName[]
  items: NavigationItem[]
}
