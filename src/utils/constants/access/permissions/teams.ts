import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Teams permission keys
export const TEAMS_PERMISSIONS = {
  TeamRead: 'team:read',
  TeamManage: 'team:manage',
} as const

// Teams permission catalogue, root first
export const TEAMS_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: TEAMS_PERMISSIONS.TeamRead,
    group: PermissionGroups.Teams,
    displayName: 'Voir les équipes',
    description: 'Consulter la composition des équipes.',
    important: false,
  },
  {
    name: TEAMS_PERMISSIONS.TeamManage,
    group: PermissionGroups.Teams,
    displayName: 'Gérer les équipes',
    description: 'Créer une équipe et déplacer ses membres.',
    important: true,
    parent: TEAMS_PERMISSIONS.TeamRead,
  },
]
