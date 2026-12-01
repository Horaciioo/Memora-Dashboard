import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Configuration permission keys
export const CONFIGURATION_PERMISSIONS = {
  ReferenceRead: 'reference:read',
  ReferenceManage: 'reference:manage',
} as const

// Configuration permission catalogue, root first
export const CONFIGURATION_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: CONFIGURATION_PERMISSIONS.ReferenceRead,
    group: PermissionGroups.Configuration,
    displayName: 'Voir la configuration',
    description: 'Consulter divisions, fonctions, YouTubeurs et états.',
    important: false,
  },
  {
    name: CONFIGURATION_PERMISSIONS.ReferenceManage,
    group: PermissionGroups.Configuration,
    displayName: 'Gérer la configuration',
    description: 'Créer et modifier les données de référence.',
    important: true,
    parent: CONFIGURATION_PERMISSIONS.ReferenceRead,
  },
]
