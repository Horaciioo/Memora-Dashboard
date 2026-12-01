import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Absences permission keys
export const ABSENCES_PERMISSIONS = {
  AbsenceRead: 'absence:read',
  AbsenceCreate: 'absence:create',
  AbsenceReview: 'absence:review',
} as const

// Absences permission catalogue, root first
export const ABSENCES_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: ABSENCES_PERMISSIONS.AbsenceCreate,
    group: PermissionGroups.Absences,
    displayName: 'Poser une absence',
    description: 'Déclarer sa propre absence.',
    important: false,
  },
  {
    name: ABSENCES_PERMISSIONS.AbsenceRead,
    group: PermissionGroups.Absences,
    displayName: 'Voir toutes les absences',
    description: 'Consulter les absences de toute l’équipe.',
    important: false,
  },
  {
    name: ABSENCES_PERMISSIONS.AbsenceReview,
    group: PermissionGroups.Absences,
    displayName: 'Traiter une absence',
    description: 'Valider ou refuser une demande.',
    important: true,
    parent: ABSENCES_PERMISSIONS.AbsenceRead,
  },
]
