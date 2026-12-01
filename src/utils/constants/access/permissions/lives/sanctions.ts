import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Sanctions permission keys
export const SANCTIONS_PERMISSIONS = {
  SanctionRead: 'sanction:read',
  SanctionManage: 'sanction:manage',
  SanctionDiscordRead: 'sanction:discord:read',
} as const

// Sanctions permission catalogue, root first
export const SANCTIONS_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: SANCTIONS_PERMISSIONS.SanctionRead,
    group: PermissionGroups.Sanctions,
    displayName: 'Voir le panel Twitch',
    description: 'Consulter le barème des sanctions Twitch d’un YouTubeur.',
    important: false,
  },
  {
    name: SANCTIONS_PERMISSIONS.SanctionDiscordRead,
    group: PermissionGroups.Sanctions,
    displayName: 'Voir le panel Discord',
    description: 'Consulter le barème des sanctions Discord d’un YouTubeur.',
    important: false,
  },
  {
    name: SANCTIONS_PERMISSIONS.SanctionManage,
    group: PermissionGroups.Sanctions,
    displayName: 'Gérer le panel de sanctions',
    description: 'Modifier les infractions, leurs exemples et leur barème.',
    important: true,
    parent: SANCTIONS_PERMISSIONS.SanctionRead,
  },
]
