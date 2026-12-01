import { NAV_COPY } from '@/declarations/ui/copy/navigation/menu'
import { Permissions } from '@/utils/constants/access/permissions'
import type { NavigationGroup } from '@/declarations/navigation/types'
import { NavigationViews } from '@/declarations/navigation/views'
import { ROUTES } from '@/declarations/navigation/routes'

// Personnel group of the sidebar
export const PERSONAL_NAVIGATION: NavigationGroup = {
  label: 'Personnel',
  from: NavigationViews.Junior,
  items: [
    {
      href: ROUTES.dashboard,
      label: NAV_COPY.home,
      icon: 'dashboard',
      maturity: 'alpha',
      quick: true,
    },
    { href: ROUTES.absences, label: 'Absences', icon: 'absences', maturity: 'new' },
    { href: ROUTES.changelog, label: 'Nouveautés', icon: 'news', quick: true },
    {
      href: ROUTES.pages,
      label: NAV_COPY.railPrivate,
      icon: 'pagePrivate',
      maturity: 'alpha',
      quick: true,
    },
    {
      href: ROUTES.play,
      label: 'Play',
      icon: 'play',
      permission: Permissions.PlayAccess,
      maturity: 'alpha',
      quick: true,
    },
    {
      href: ROUTES.calendar,
      label: 'Calendrier',
      icon: 'meetings',
      permission: Permissions.CalendarRead,
      maturity: 'beta',
    },
    {
      href: ROUTES.trainings,
      label: 'Formations',
      icon: 'academy',
      permission: Permissions.AcademyTrainingComplete,
      // Juniors train
      visibleWhen: { statuses: ['ACADEMY'], roles: ['ADMIN', 'EMPLOYE', 'RESPONSABLE'] },
      maturity: 'alpha',
    },
    {
      href: ROUTES.intelligence,
      label: 'Memora Intelligence',
      icon: 'spark',
      permission: Permissions.IntelligenceUse,
      maturity: 'alpha',
    },
  ],
}
