import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Calendar permission keys
export const CALENDAR_PERMISSIONS = {
  CalendarRead: 'calendar:read',
  CalendarManage: 'calendar:manage',
} as const

// Calendar permission catalogue, root first
export const CALENDAR_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: CALENDAR_PERMISSIONS.CalendarRead,
    group: PermissionGroups.Calendar,
    displayName: 'Voir le calendrier',
    description: 'Ouvrir le calendrier partagé, filtré sur ce qui est visible.',
    important: false,
  },
  {
    name: CALENDAR_PERMISSIONS.CalendarManage,
    group: PermissionGroups.Calendar,
    displayName: 'Gérer le calendrier',
    description: 'Poser, déplacer et supprimer une entrée du calendrier.',
    important: false,
    parent: CALENDAR_PERMISSIONS.CalendarRead,
  },
]
