import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Meetings permission keys
export const MEETINGS_PERMISSIONS = {
  MeetingRead: 'meeting:read',
  MeetingCreate: 'meeting:create',
  MeetingUpdate: 'meeting:update',
  MeetingDelete: 'meeting:delete',
  MeetingContentRead: 'meeting:content:read',
  WorkLogRead: 'work:log:read',
} as const

// Meetings permission catalogue, root first
export const MEETINGS_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: MEETINGS_PERMISSIONS.MeetingRead,
    group: PermissionGroups.Meetings,
    displayName: 'Voir les réunions',
    description: 'Consulter le planning des réunions.',
    important: false,
  },
  {
    name: MEETINGS_PERMISSIONS.MeetingCreate,
    group: PermissionGroups.Meetings,
    displayName: 'Planifier une réunion',
    description: 'Créer une réunion et convoquer des participants.',
    important: false,
    parent: MEETINGS_PERMISSIONS.MeetingRead,
  },
  {
    name: MEETINGS_PERMISSIONS.MeetingUpdate,
    group: PermissionGroups.Meetings,
    displayName: 'Modifier une réunion',
    description: 'Changer date, état et participants.',
    important: false,
    parent: MEETINGS_PERMISSIONS.MeetingRead,
  },
  {
    name: MEETINGS_PERMISSIONS.MeetingDelete,
    group: PermissionGroups.Meetings,
    displayName: 'Supprimer une réunion',
    description: 'Retirer définitivement une réunion.',
    important: true,
    parent: MEETINGS_PERMISSIONS.MeetingRead,
  },
  {
    name: MEETINGS_PERMISSIONS.MeetingContentRead,
    group: PermissionGroups.Meetings,
    displayName: 'Voir le contenu d’une réunion',
    description: 'Lire l’introduction et les sujets, au-delà de l’aperçu.',
    important: false,
    parent: MEETINGS_PERMISSIONS.MeetingRead,
  },
  {
    name: MEETINGS_PERMISSIONS.WorkLogRead,
    group: PermissionGroups.Meetings,
    displayName: 'Voir les logs du travail',
    description: 'Lire le journal des projets, des tâches et des réunions.',
    important: false,
    parent: MEETINGS_PERMISSIONS.MeetingRead,
  },
]
