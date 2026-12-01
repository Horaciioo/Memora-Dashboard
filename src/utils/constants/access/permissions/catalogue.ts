import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'
import {
  MEMBERS_PERMISSIONS,
  MEMBERS_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/people/members'
import {
  PROJECTS_PERMISSIONS,
  PROJECTS_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/work/projects'
import {
  TASKS_PERMISSIONS,
  TASKS_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/work/tasks'
import {
  MEETINGS_PERMISSIONS,
  MEETINGS_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/work/meetings'
import {
  ABSENCES_PERMISSIONS,
  ABSENCES_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/work/absences'
import {
  CALENDAR_PERMISSIONS,
  CALENDAR_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/work/calendar'
import {
  LIVECON_PERMISSIONS,
  LIVECON_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/lives/livecon'
import {
  LIVE_PERMISSIONS,
  LIVE_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/lives/live'
import {
  SANCTIONS_PERMISSIONS,
  SANCTIONS_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/lives/sanctions'
import {
  RECRUITMENT_PERMISSIONS,
  RECRUITMENT_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/programs/recruitment'
import {
  ACADEMY_PERMISSIONS,
  ACADEMY_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/programs/academy'
import {
  LEGACY_PERMISSIONS,
  LEGACY_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/programs/legacy'
import {
  PLAY_PERMISSIONS,
  PLAY_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/apps/play'
import {
  UNBAN_PERMISSIONS,
  UNBAN_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/lives/unban'
import {
  TEAMS_PERMISSIONS,
  TEAMS_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/people/teams'
import {
  CONFIGURATION_PERMISSIONS,
  CONFIGURATION_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/people/configuration'
import {
  INTELLIGENCE_PERMISSIONS,
  INTELLIGENCE_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/apps/intelligence'
import {
  ACCESS_PERMISSIONS,
  ACCESS_PERMISSION_LIST,
} from '@/utils/constants/access/permissions/people/access'

// Every permission key, grouped by feature
export const Permissions = {
  ...MEMBERS_PERMISSIONS,
  ...PROJECTS_PERMISSIONS,
  ...TASKS_PERMISSIONS,
  ...MEETINGS_PERMISSIONS,
  ...ABSENCES_PERMISSIONS,
  ...LIVECON_PERMISSIONS,
  ...LIVE_PERMISSIONS,
  ...SANCTIONS_PERMISSIONS,
  ...RECRUITMENT_PERMISSIONS,
  ...ACADEMY_PERMISSIONS,
  ...LEGACY_PERMISSIONS,
  ...CALENDAR_PERMISSIONS,
  ...TEAMS_PERMISSIONS,
  ...CONFIGURATION_PERMISSIONS,
  ...ACCESS_PERMISSIONS,
  ...PLAY_PERMISSIONS,
  ...UNBAN_PERMISSIONS,
  ...INTELLIGENCE_PERMISSIONS,
} as const

export type PermissionName = (typeof Permissions)[keyof typeof Permissions]

/**
 * Permission catalogue — one root permission per page
 * @type {PermissionMeta[]}
 */

export const PermissionsList: PermissionMeta[] = [
  ...MEMBERS_PERMISSION_LIST,
  ...PROJECTS_PERMISSION_LIST,
  ...TASKS_PERMISSION_LIST,
  ...MEETINGS_PERMISSION_LIST,
  ...ABSENCES_PERMISSION_LIST,
  ...CALENDAR_PERMISSION_LIST,
  ...LIVECON_PERMISSION_LIST,
  ...LIVE_PERMISSION_LIST,
  ...SANCTIONS_PERMISSION_LIST,
  ...RECRUITMENT_PERMISSION_LIST,
  ...ACADEMY_PERMISSION_LIST,
  ...LEGACY_PERMISSION_LIST,
  ...PLAY_PERMISSION_LIST,
  ...UNBAN_PERMISSION_LIST,
  ...TEAMS_PERMISSION_LIST,
  ...CONFIGURATION_PERMISSION_LIST,
  ...INTELLIGENCE_PERMISSION_LIST,
  ...ACCESS_PERMISSION_LIST,
]
