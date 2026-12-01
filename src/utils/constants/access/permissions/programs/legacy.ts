import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Legacy permission keys
export const LEGACY_PERMISSIONS = {
  LegacyRead: 'legacy:read',
  LegacyManage: 'legacy:manage',
} as const

// Legacy permission catalogue, root first
export const LEGACY_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: LEGACY_PERMISSIONS.LegacyRead,
    group: PermissionGroups.Legacy,
    displayName: 'Voir les parcours Legacy',
    description: 'Suivre les parcours de formation des futurs Responsables.',
    important: false,
  },
  {
    name: LEGACY_PERMISSIONS.LegacyManage,
    group: PermissionGroups.Legacy,
    displayName: 'Piloter les parcours Legacy',
    description: 'Ouvrir un parcours, noter chaque module et suivre la progression.',
    important: true,
    parent: LEGACY_PERMISSIONS.LegacyRead,
  },
]
