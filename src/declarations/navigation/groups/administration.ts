import { Permissions } from '@/utils/constants/access/permissions'
import type { NavigationGroup } from '@/declarations/navigation/types'
import { NavigationViews } from '@/declarations/navigation/views'
import { ROUTES } from '@/declarations/navigation/routes'

// Administration group of the sidebar
export const ADMINISTRATION_NAVIGATION: NavigationGroup = {
  label: 'Administration',
  from: NavigationViews.Lead,
  items: [
    {
      href: ROUTES.settings,
      label: 'Configuration',
      icon: 'settings',
      permission: Permissions.ReferenceRead,
      maturity: 'alpha',
    },
    {
      href: ROUTES.system,
      label: 'Système',
      icon: 'system',
      from: NavigationViews.Administration,
      permission: Permissions.AccessManage,
      // The employee never sees the system
      visibleWhen: { roles: ['ADMIN'] },
    },
  ],
}
