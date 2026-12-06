import { ROLE_REGISTRY } from '@/declarations/access/roles'
import { VIEW_ROLES } from '@/declarations/access/views'
import type { NavigationViewName } from '@/declarations/navigation'
import type { ActualIdentity, SessionUser } from '@/types/people/auth'
import { GLOBAL_ROLES, MemberRoles } from '@/utils/constants/access/hierarchy'
import type { MemberRoleName } from '@/utils/constants/access/hierarchy'

/**
 * Rank of a level
 * @param {ActualIdentity} level - Real identity
 * @return {number} - Hierarchy rank
 */

const rankOf = ({ role, isRoot }: ActualIdentity): number =>
  ROLE_REGISTRY.get(isRoot ? MemberRoles.Admin : role).rank

/**
 * Role view makes member wear
 * @param {NavigationViewName | null} view - View chosen
 * @param {ActualIdentity} actual - Real identity
 * @return {MemberRoleName | null} - Null when nothing is simulated
 */

export const simulatedRoleOf = (
  view: NavigationViewName | null,
  actual: ActualIdentity
): MemberRoleName | null => {
  if (!view) return null

  const role = VIEW_ROLES[view]

  // A view never lifts the level
  return ROLE_REGISTRY.get(role).rank < rankOf(actual) ? role : null
}

/**
 * Check a simulated view
 * @param {SessionUser} session - Signed-in member
 * @return {boolean} - Wears a lower level
 */

export const isSimulated = (session: SessionUser): boolean =>
  session.role !== session.actual.role || session.isRoot !== session.actual.isRoot

/**
 * Check a level reaching every creator
 * @param {ActualIdentity} actual - Real identity
 * @return {boolean} - Reaches every creator
 */

export const isActualGlobal = ({ role, isRoot }: ActualIdentity): boolean =>
  isRoot || GLOBAL_ROLES.includes(role)

/**
 * Check a real lead level
 * @param {ActualIdentity} actual - Real identity
 * @return {boolean} - Responsable or above
 */

export const isActualLead = (actual: ActualIdentity): boolean =>
  rankOf(actual) >= ROLE_REGISTRY.get(MemberRoles.Responsable).rank
