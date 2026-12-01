import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Play permission keys
export const PLAY_PERMISSIONS = {
  PlayAccess: 'play:access',
  PlayManage: 'play:manage',
} as const

// Play permission catalogue, root first
export const PLAY_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: PLAY_PERMISSIONS.PlayAccess,
    group: PermissionGroups.Play,
    displayName: 'Jouer à Memora Play',
    description: 'Ouvrir Memora Play, créer et rejoindre des parties.',
    important: false,
  },
  {
    name: PLAY_PERMISSIONS.PlayManage,
    group: PermissionGroups.Play,
    displayName: 'Gérer la progression Play',
    description:
      'Passer de l’XP, fixer un niveau, remettre à zéro ou sortir un modérateur de sa partie.',
    important: true,
    parent: PLAY_PERMISSIONS.PlayAccess,
  },
]
