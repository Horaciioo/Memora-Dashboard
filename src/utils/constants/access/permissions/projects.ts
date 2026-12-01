import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Projects permission keys
export const PROJECTS_PERMISSIONS = {
  ProjectRead: 'project:read',
  ProjectCreate: 'project:create',
  ProjectUpdate: 'project:update',
  ProjectDelete: 'project:delete',
  ProjectReadAll: 'project:read:all',
  CommunicationRead: 'communication:read',
  CommunicationWrite: 'communication:write',
} as const

// Projects permission catalogue, root first
export const PROJECTS_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: PROJECTS_PERMISSIONS.ProjectRead,
    group: PermissionGroups.Projects,
    displayName: 'Voir les projets',
    description: 'Ouvrir le tableau et les fiches projet.',
    important: false,
  },
  {
    name: PROJECTS_PERMISSIONS.ProjectCreate,
    group: PermissionGroups.Projects,
    displayName: 'Créer un projet',
    description: 'Ouvrir un nouveau projet.',
    important: false,
    parent: PROJECTS_PERMISSIONS.ProjectRead,
  },
  {
    name: PROJECTS_PERMISSIONS.ProjectUpdate,
    group: PermissionGroups.Projects,
    displayName: 'Modifier un projet',
    description: 'Changer état, priorité, deadline et équipe.',
    important: false,
    parent: PROJECTS_PERMISSIONS.ProjectRead,
  },
  {
    name: PROJECTS_PERMISSIONS.ProjectDelete,
    group: PermissionGroups.Projects,
    displayName: 'Supprimer un projet',
    description: 'Retirer définitivement un projet.',
    important: true,
    parent: PROJECTS_PERMISSIONS.ProjectRead,
  },
  {
    name: PROJECTS_PERMISSIONS.ProjectReadAll,
    group: PermissionGroups.Projects,
    displayName: 'Voir tous les projets',
    description:
      'Sans elle, seuls les projets où le membre est cité sont visibles, avec leurs tâches et réunions.',
    important: false,
    parent: PROJECTS_PERMISSIONS.ProjectRead,
  },
  {
    name: PROJECTS_PERMISSIONS.CommunicationRead,
    group: PermissionGroups.Projects,
    displayName: 'Voir les communications',
    description: 'Lire les annonces rédigées sur un projet.',
    important: false,
    parent: PROJECTS_PERMISSIONS.ProjectRead,
  },
  {
    name: PROJECTS_PERMISSIONS.CommunicationWrite,
    group: PermissionGroups.Projects,
    displayName: 'Rédiger une communication',
    description: 'Écrire et publier une annonce de projet.',
    important: false,
    parent: PROJECTS_PERMISSIONS.ProjectRead,
  },
]
