import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Members permission keys
export const MEMBERS_PERMISSIONS = {
  MemberRead: 'member:read',
  MemberCreate: 'member:create',
  MemberUpdate: 'member:update',
  MemberDelete: 'member:delete',
  MemberNoteRead: 'member:note:read',
  MemberNoteWrite: 'member:note:write',
  MemberLogRead: 'member:log:read',
} as const

// Members permission catalogue, root first
export const MEMBERS_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: MEMBERS_PERMISSIONS.MemberRead,
    group: PermissionGroups.Members,
    displayName: 'Voir les modérateurs',
    description: 'Ouvrir la liste et les fiches des modérateurs.',
    important: false,
  },
  {
    name: MEMBERS_PERMISSIONS.MemberCreate,
    group: PermissionGroups.Members,
    displayName: 'Ajouter un modérateur',
    description: 'Créer une fiche et son accès au dashboard.',
    important: true,
    parent: MEMBERS_PERMISSIONS.MemberRead,
  },
  {
    name: MEMBERS_PERMISSIONS.MemberUpdate,
    group: PermissionGroups.Members,
    displayName: 'Modifier un modérateur',
    description: 'Changer division, fonction, YouTubeur et informations.',
    important: false,
    parent: MEMBERS_PERMISSIONS.MemberRead,
  },
  {
    name: MEMBERS_PERMISSIONS.MemberDelete,
    group: PermissionGroups.Members,
    displayName: 'Supprimer un modérateur',
    description: 'Retirer définitivement une fiche et son accès.',
    important: true,
    parent: MEMBERS_PERMISSIONS.MemberRead,
  },
  {
    name: MEMBERS_PERMISSIONS.MemberNoteRead,
    group: PermissionGroups.Members,
    displayName: 'Lire les notes privées',
    description: 'Voir les notes posées sur un modérateur.',
    important: true,
    parent: MEMBERS_PERMISSIONS.MemberRead,
  },
  {
    name: MEMBERS_PERMISSIONS.MemberNoteWrite,
    group: PermissionGroups.Members,
    displayName: 'Écrire une note privée',
    description: 'Poser ou retirer une note sur un modérateur.',
    important: true,
    parent: MEMBERS_PERMISSIONS.MemberRead,
  },
  {
    name: MEMBERS_PERMISSIONS.MemberLogRead,
    group: PermissionGroups.Members,
    displayName: 'Lire les logs',
    description: 'Consulter le journal d’activité d’un modérateur.',
    important: false,
    parent: MEMBERS_PERMISSIONS.MemberRead,
  },
]
