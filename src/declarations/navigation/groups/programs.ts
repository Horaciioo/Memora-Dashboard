import { Permissions } from '@/utils/constants/access/permissions'
import type { NavigationGroup } from '@/declarations/navigation/types'
import { NavigationViews } from '@/declarations/navigation/views'
import { ROUTES } from '@/declarations/navigation/routes'

// Programmes group of the sidebar
export const PROGRAMS_NAVIGATION: NavigationGroup = {
  label: 'Programmes',
  from: NavigationViews.Lead,
  items: [
    {
      href: ROUTES.recruitments,
      label: 'Recrutements',
      icon: 'recruitment',
      permission: Permissions.RecruitmentRead,
      maturity: 'beta',
    },
    {
      href: ROUTES.academy,
      label: 'Academy',
      icon: 'academy',
      permission: Permissions.AcademyRead,
      maturity: 'beta',
    },
    {
      href: ROUTES.legacy,
      label: 'Legacy',
      icon: 'flame',
      permission: Permissions.LegacyRead,
      maturity: 'alpha',
    },
  ],
}
