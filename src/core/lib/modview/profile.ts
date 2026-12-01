import { ModViewProfiles } from '@/declarations/modview/settings/profiles'
import type { ModViewProfileName } from '@/declarations/modview/settings/profiles'
import { Permissions } from '@/utils/constants/access/permissions'
import type { PermissionName } from '@/utils/constants/access/permissions'

/**
 * Seat member holds on live
 * @param {PermissionName[]} permissions - Held on the live
 * @return {ModViewProfileName} - Seat
 */

export const profileOfPermissions = (permissions: PermissionName[]): ModViewProfileName => {
  // Only Admin talks in Livecon 1
  if (permissions.includes(Permissions.LiveCrisisChat)) return ModViewProfiles.Admin
  if (permissions.includes(Permissions.LiveRoster)) return ModViewProfiles.Lead
  if (permissions.includes(Permissions.LiveFocus)) return ModViewProfiles.Referent

  return ModViewProfiles.Moderator
}
