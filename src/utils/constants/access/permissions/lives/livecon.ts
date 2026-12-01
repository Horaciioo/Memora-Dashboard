import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Livecon permission keys
export const LIVECON_PERMISSIONS = {
  LiveconRead: 'livecon:read',
  LiveconUpdate: 'livecon:update',
} as const

// Livecon permission catalogue, root first
export const LIVECON_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: LIVECON_PERMISSIONS.LiveconRead,
    group: PermissionGroups.Livecon,
    displayName: 'Voir le livecon',
    description: 'Consulter le niveau de vigilance courant.',
    important: false,
  },
  {
    name: LIVECON_PERMISSIONS.LiveconUpdate,
    group: PermissionGroups.Livecon,
    displayName: 'Changer le livecon',
    description: 'Basculer le niveau de vigilance d’un YouTubeur.',
    important: true,
    parent: LIVECON_PERMISSIONS.LiveconRead,
  },
]
