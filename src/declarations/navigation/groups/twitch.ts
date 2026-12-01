import { Permissions } from '@/utils/constants/access/permissions'
import type { NavigationGroup } from '@/declarations/navigation/types'
import { NavigationViews } from '@/declarations/navigation/views'
import { ROUTES } from '@/declarations/navigation/routes'

// Twitch group of the sidebar
export const TWITCH_NAVIGATION: NavigationGroup = {
  label: 'Twitch',
  from: NavigationViews.Junior,
  items: [
    {
      href: ROUTES.lives,
      label: 'Lives',
      icon: 'liveDot',
      permission: Permissions.LiveRead,
      maturity: 'alpha',
      onLive: true,
    },
    {
      href: ROUTES.sanctions,
      label: 'Panel Twitch',
      icon: 'liveconCrisis',
      permission: Permissions.SanctionRead,
      maturity: 'new',
    },
  ],
}
