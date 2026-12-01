import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Tasks permission keys
export const TASKS_PERMISSIONS = {
  TaskRead: 'task:read',
  TaskCreate: 'task:create',
  TaskUpdate: 'task:update',
  TaskDelete: 'task:delete',
  TaskManage: 'task:manage',
} as const

// Tasks permission catalogue, root first
export const TASKS_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: TASKS_PERMISSIONS.TaskRead,
    group: PermissionGroups.Tasks,
    displayName: 'Voir les tâches',
    description: 'Ouvrir le tableau des tâches.',
    important: false,
  },
  {
    name: TASKS_PERMISSIONS.TaskCreate,
    group: PermissionGroups.Tasks,
    displayName: 'Créer une tâche',
    description: 'Ajouter une tâche et l’attribuer.',
    important: false,
    parent: TASKS_PERMISSIONS.TaskRead,
  },
  {
    name: TASKS_PERMISSIONS.TaskUpdate,
    group: PermissionGroups.Tasks,
    displayName: 'Modifier une tâche',
    description: 'Changer état, date et responsable.',
    important: false,
    parent: TASKS_PERMISSIONS.TaskRead,
  },
  {
    name: TASKS_PERMISSIONS.TaskDelete,
    group: PermissionGroups.Tasks,
    displayName: 'Supprimer une tâche',
    description: 'Retirer définitivement une tâche.',
    important: true,
    parent: TASKS_PERMISSIONS.TaskRead,
  },
  {
    name: TASKS_PERMISSIONS.TaskManage,
    group: PermissionGroups.Tasks,
    displayName: 'Piloter une tâche',
    description: 'Changer le responsable, l’état et la deadline d’une tâche.',
    important: false,
    parent: TASKS_PERMISSIONS.TaskUpdate,
  },
]
