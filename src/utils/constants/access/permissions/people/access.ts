import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Access permission keys
export const ACCESS_PERMISSIONS = {
  AccessManage: 'access:manage',
} as const

// Access permission catalogue, root first
export const ACCESS_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: ACCESS_PERMISSIONS.AccessManage,
    group: PermissionGroups.Access,
    displayName: 'Gérer les accès et la console',
    description: 'Attribuer les permissions par rôle et par fonction, ouvrir la console admin.',
    important: true,
  },
]
