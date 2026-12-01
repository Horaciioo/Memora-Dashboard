import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Intelligence permission keys
export const INTELLIGENCE_PERMISSIONS = {
  IntelligenceUse: 'intelligence:use',
} as const

// Intelligence permission catalogue, root first
export const INTELLIGENCE_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: INTELLIGENCE_PERMISSIONS.IntelligenceUse,
    group: PermissionGroups.Intelligence,
    displayName: 'Utiliser Memora Intelligence',
    description:
      'Ouvrir la page de Memora et s’en servir. Les Responsables y entrent d’office, les autres par la liste blanche.',
    important: false,
  },
]
