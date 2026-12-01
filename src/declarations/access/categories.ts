import { createRegistry } from '@/core/lib/registry'
import { AccessCategories, MemberRoles } from '@/utils/constants/access/hierarchy'
import type { AccessCategoryName, MemberRoleName } from '@/utils/constants/access/hierarchy'

/**
 * Access console category metadata
 * @typedef {Object} AccessCategoryOption
 * @property {string} label - Heading of the rail section
 * @property {number} position - Display order
 * @property {MemberRoleName} tier - Level the functions sit at
 * @property {MemberRoleName} [role] - Level shown as the base row
 */

interface AccessCategoryOption {
  label: string
  position: number
  tier: MemberRoleName
  role?: MemberRoleName
}

// Leaders sit above the administration
const ACCESS_CATEGORY_MAP: Record<AccessCategoryName, AccessCategoryOption> = {
  [AccessCategories.Leader]: {
    label: 'Leader',
    position: 0,
    tier: MemberRoles.Admin,
    role: MemberRoles.Admin,
  },
  [AccessCategories.Employe]: {
    label: 'Employés',
    position: 1,
    tier: MemberRoles.Employe,
    role: MemberRoles.Employe,
  },
  [AccessCategories.Administration]: {
    label: 'Administration',
    position: 2,
    tier: MemberRoles.Responsable,
    role: MemberRoles.Responsable,
  },
  [AccessCategories.Responsabilite]: {
    label: 'Responsabilité',
    position: 3,
    tier: MemberRoles.Responsable,
  },
  [AccessCategories.Moderation]: {
    label: 'Modérateurs',
    position: 4,
    tier: MemberRoles.Moderateur,
    role: MemberRoles.Moderateur,
  },
  [AccessCategories.Junior]: {
    label: 'Juniors',
    position: 5,
    tier: MemberRoles.Junior,
    role: MemberRoles.Junior,
  },
  [AccessCategories.JuniorResponsable]: {
    label: 'Juniors responsables',
    position: 6,
    tier: MemberRoles.Junior,
  },
}

export const ACCESS_CATEGORY_REGISTRY = createRegistry(ACCESS_CATEGORY_MAP)

/**
 * Categories in rail order
 * @type {AccessCategoryName[]}
 */

export const ACCESS_CATEGORY_ORDER: AccessCategoryName[] = ACCESS_CATEGORY_REGISTRY.keys
  .slice()
  .sort(
    (left, right) =>
      ACCESS_CATEGORY_REGISTRY.get(left).position - ACCESS_CATEGORY_REGISTRY.get(right).position
  )

/**
 * Fallback category for unknown value
 * @param {string} value - Raw category
 * @return {AccessCategoryName} - Known category
 */

export const readCategory = (value: string): AccessCategoryName =>
  ACCESS_CATEGORY_REGISTRY.has(value) ? (value as AccessCategoryName) : AccessCategories.Moderation
