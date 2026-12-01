import { AUTH_ROUTES } from '@/core/lib/api/paths/auth'
import { PREFERENCES_ROUTES } from '@/core/lib/api/paths/preferences'
import { SYSTEM_ROUTES } from '@/core/lib/api/paths/system'
import { MEMBERS_ROUTES } from '@/core/lib/api/paths/members'
import { PAGES_ROUTES } from '@/core/lib/api/paths/pages'
import { PLAY_ROUTES } from '@/core/lib/api/paths/play'
import { WORK_ROUTES } from '@/core/lib/api/paths/work'
import { ACADEMY_ROUTES } from '@/core/lib/api/paths/academy'
import { CALENDAR_ROUTES } from '@/core/lib/api/paths/calendar'
import { LIVES_ROUTES } from '@/core/lib/api/paths/lives'
import { RECRUITMENT_ROUTES } from '@/core/lib/api/paths/recruitment'
import { UNBAN_ROUTES } from '@/core/lib/api/paths/unban'
import { NOTIFICATIONS_ROUTES } from '@/core/lib/api/paths/notifications'
import { ASSISTANT_ROUTES } from '@/core/lib/api/paths/assistant'

/**
 * Single source of every API path
 * @type {Record<string, string | ((...parts: string[]) => string)>}
 */

export const API_ROUTES = {
  ...AUTH_ROUTES,
  ...PREFERENCES_ROUTES,
  ...SYSTEM_ROUTES,
  ...MEMBERS_ROUTES,
  ...PAGES_ROUTES,
  ...PLAY_ROUTES,
  ...WORK_ROUTES,
  ...ACADEMY_ROUTES,
  ...CALENDAR_ROUTES,
  ...LIVES_ROUTES,
  ...RECRUITMENT_ROUTES,
  ...UNBAN_ROUTES,
  ...NOTIFICATIONS_ROUTES,
  ...ASSISTANT_ROUTES,
} as const
