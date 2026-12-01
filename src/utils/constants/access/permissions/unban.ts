import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Unban permission keys
export const UNBAN_PERMISSIONS = {
  UnbanRead: 'unban:read',
  UnbanHandle: 'unban:handle',
  UnbanLinks: 'unban:links',
  UnbanManage: 'unban:manage',
} as const

// Unban permission catalogue, root first
export const UNBAN_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: UNBAN_PERMISSIONS.UnbanRead,
    group: PermissionGroups.Unban,
    displayName: 'Voir les demandes de déban',
    description:
      'Ouvrir la page Débannissement et lire les demandes des YouTubeurs de ton périmètre.',
    important: false,
  },
  {
    name: UNBAN_PERMISSIONS.UnbanHandle,
    group: PermissionGroups.Unban,
    displayName: 'Traiter les demandes de déban',
    description: 'Prendre une demande en charge, la noter, la trancher et s’en occuper.',
    important: false,
    parent: UNBAN_PERMISSIONS.UnbanRead,
  },
  {
    name: UNBAN_PERMISSIONS.UnbanLinks,
    group: PermissionGroups.Unban,
    displayName: 'Gérer les liens de déban',
    description: 'Générer, prolonger et révoquer les liens envoyés aux personnes bannies.',
    important: false,
    parent: UNBAN_PERMISSIONS.UnbanRead,
  },
  {
    name: UNBAN_PERMISSIONS.UnbanManage,
    group: PermissionGroups.Unban,
    displayName: 'Gérer Débannissement',
    description:
      'Confier une demande à quelqu’un, rouvrir une décision, éditer et publier le formulaire.',
    important: true,
    parent: UNBAN_PERMISSIONS.UnbanRead,
  },
]
