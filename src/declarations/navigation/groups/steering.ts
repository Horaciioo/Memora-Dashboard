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
      icon: 'broadcaster',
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
    // Observers read sessions from Mod View
    {
      href: ROUTES.recruitments,
      label: 'Recrutements',
      icon: 'recruitment',
      hiddenIn: [NavigationViews.Lead, NavigationViews.Administration],
      permission: Permissions.RecruitmentObserve,
      maturity: 'beta',
    },
    // Référents open Academy from Mod View
    {
      href: ROUTES.academy,
      label: 'Academy',
      icon: 'skill',
      hiddenIn: [NavigationViews.Lead, NavigationViews.Administration],
      permission: Permissions.AcademyRead,
      maturity: 'beta',
    },
  ],
}
