import type { NavigationGroup } from '@/declarations/navigation/types'
import { PERSONAL_NAVIGATION } from '@/declarations/navigation/groups/personal'
import { STEERING_NAVIGATION } from '@/declarations/navigation/groups/steering'
import { PROGRAMS_NAVIGATION } from '@/declarations/navigation/groups/programs'
import { TWITCH_NAVIGATION } from '@/declarations/navigation/groups/twitch'
import { DISCORD_NAVIGATION } from '@/declarations/navigation/groups/discord'
import { ADMINISTRATION_NAVIGATION } from '@/declarations/navigation/groups/administration'

/**
 * Sidebar navigation tree
 * @type {NavigationGroup[]}
 */

export const NAVIGATION: NavigationGroup[] = [
  PERSONAL_NAVIGATION,
  STEERING_NAVIGATION,
  PROGRAMS_NAVIGATION,
  TWITCH_NAVIGATION,
  DISCORD_NAVIGATION,
  ADMINISTRATION_NAVIGATION,
]
