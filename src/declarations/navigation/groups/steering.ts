import { MANAGEMENT_PAGES, managementHref } from '@/declarations/management/pages'
import { NAV_COPY } from '@/declarations/ui/copy/navigation/menu'
import { Permissions } from '@/utils/constants/access/permissions'
import type { NavigationGroup } from '@/declarations/navigation/types'
import { NavigationViews } from '@/declarations/navigation/views'
import { ROUTES } from '@/declarations/navigation/routes'

// Pilotage group of the sidebar
export const STEERING_NAVIGATION: NavigationGroup = {
  label: 'Pilotage',
  from: NavigationViews.Junior,
  items: [
    {
      href: ROUTES.members,
      label: 'Modérateurs',
      icon: 'members',
      from: NavigationViews.Lead,
      permission: Permissions.MemberRead,
    },
    {
      href: ROUTES.projects,
      label: 'Projets',
      icon: 'projects',
      permission: Permissions.ProjectRead,
    },
    {
      href: ROUTES.tasks,
      label: 'Tâches',
      icon: 'tasks',
      permission: Permissions.TaskRead,
    },
    {
      href: ROUTES.meetings,
      label: 'Réunions',
      icon: 'meetings',
      permission: Permissions.MeetingRead,
    },
    {
      href: ROUTES.announcements,
      label: 'Communications',
      icon: 'communications',
      permission: Permissions.CommunicationRead,
      maturity: 'new',
    },
    {
      href: ROUTES.management,
      label: NAV_COPY.management,
      icon: 'settingsLine',
      from: NavigationViews.Lead,
      maturity: 'new',
      children: MANAGEMENT_PAGES.map((page) => ({
        href: managementHref(page.key),
        label: page.label,
        permission: page.permission,
      })),
    },
    // The Observateurs read the sessions from the moderator view, Programmes holds them above
    {
      href: ROUTES.recruitments,
      label: 'Recrutements',
      icon: 'recruitment',
      hiddenIn: [NavigationViews.Lead, NavigationViews.Administration],
      permission: Permissions.RecruitmentObserve,
      maturity: 'beta',
    },
    // The Référents open the Academy from the moderator view, Programmes holds it above
    {
      href: ROUTES.academy,
      label: 'Academy',
      icon: 'academy',
      hiddenIn: [NavigationViews.Lead, NavigationViews.Administration],
      permission: Permissions.AcademyRead,
      maturity: 'beta',
    },
  ],
}
