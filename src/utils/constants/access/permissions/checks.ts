import { PermissionsList } from '@/utils/constants/access/permissions/catalogue'
import type { PermissionName } from '@/utils/constants/access/permissions/catalogue'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

/**
 * Permission lookup
 * @type {Map<PermissionName, PermissionMeta>}
 */

const PERMISSION_INDEX = new Map(PermissionsList.map((entry) => [entry.name, entry]))

/**
 * Children of a page permission
 * @type {Map<PermissionName, PermissionName[]>}
 */

export const PERMISSION_CHILDREN: Map<PermissionName, PermissionName[]> = PermissionsList.reduce(
  (map, entry) => {
    if (entry.parent) map.set(entry.parent, [...(map.get(entry.parent) ?? []), entry.name])

    return map
  },
  new Map<PermissionName, PermissionName[]>()
)

/**
 * Read permission metadata
 * @param {PermissionName} name - Permission key
 * @return {PermissionMeta | undefined} - Metadata
 */

export const permissionMeta = (name: PermissionName): PermissionMeta | undefined =>
  PERMISSION_INDEX.get(name)

/**
 * Check known permission
 * @param {string} candidate - Raw string
 * @return {boolean} - Known permission
 */

export const isPermissionName = (candidate: string): candidate is PermissionName =>
  PERMISSION_INDEX.has(candidate as PermissionName)

/**
 * Drop every refinement whose page permission is missing
 * @param {Iterable<PermissionName>} granted - Permissions held
 * @return {PermissionName[]} - Permissions with an inert refinement removed
 */

export const prunePermissions = (granted: Iterable<PermissionName>): PermissionName[] => {
  const held = new Set(granted)

  // A refinement carries no weight without the page it refines
  for (const entry of PermissionsList) {
    if (entry.parent && held.has(entry.name) && !held.has(entry.parent)) held.delete(entry.name)
  }

  return [...held]
}

/**
 * Check any permission
 * @param {PermissionName[]} userPermissions - Permissions held
 * @param {PermissionName | PermissionName[]} required - Permission needed
 * @return {boolean} - Has permission
 */

export function hasPermission(
  userPermissions: PermissionName[],
  required: PermissionName | PermissionName[]
): boolean {
  if (typeof required === 'string') return userPermissions.includes(required)

  return required.some((permission) => userPermissions.includes(permission))
}

/**
 * Check all permissions
 * @param {PermissionName[]} userPermissions - Permissions held
 * @param {PermissionName[]} required - Permissions needed
 * @return {boolean} - Has all
 */

export function hasEveryPermission(
  userPermissions: PermissionName[],
  required: PermissionName[]
): boolean {
  return required.every((permission) => userPermissions.includes(permission))
}
