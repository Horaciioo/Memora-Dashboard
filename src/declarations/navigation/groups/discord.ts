import { Permissions } from '@/utils/constants/access/permissions'
import type { NavigationGroup } from '@/declarations/navigation/types'
import { NavigationViews } from '@/declarations/navigation/views'
import { ROUTES } from '@/declarations/navigation/routes'

// Discord group of the sidebar
export const DISCORD_NAVIGATION: NavigationGroup = {
  label: 'Discord',
  from: NavigationViews.Junior,
  items: [
    {
      href: ROUTES.discordSanctions,
      label: 'Panel Discord',
      icon: 'liveconCrisis',
      permission: Permissions.SanctionDiscordRead,
      maturity: 'new',
    },
    { href: ROUTES.marsha, label: 'Marsha Bots', icon: 'discord' },
    {
      href: ROUTES.unban,
      label: 'Débannissement',
      icon: 'unlock',
      permission: Permissions.UnbanRead,
      maturity: 'new',
    },
  ],
}
