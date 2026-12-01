export { PLAY_INVITE_QUERY, ROUTES, TRAININGS_DONE_PARAM } from '@/declarations/navigation/routes'
export {
  NavigationViews,
  NAVIGATION_VIEW_ORDER,
  viewDepth,
  isNavigationView,
  nextNavigationView,
} from '@/declarations/navigation/views'
export type { NavigationViewName } from '@/declarations/navigation/views'
export type {
  NavigationCondition,
  NavigationChild,
  NavigationItem,
  NavigationGroup,
} from '@/declarations/navigation/types'
export {
  matchesNavigation,
  groupInView,
  itemInView,
  visibleNavGroups,
} from '@/declarations/navigation/visibility'
export { NAVIGATION } from '@/declarations/navigation/tree'
export { SEGMENT_LABELS, RECORD_LABELS } from '@/declarations/navigation/crumbs'
export type { Crumb } from '@/declarations/navigation/crumbs'
export { maturityOfPath, groupLabelOfPath } from '@/declarations/navigation/maturity'
