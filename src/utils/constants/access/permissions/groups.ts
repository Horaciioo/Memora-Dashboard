import type { PermissionName } from '@/utils/constants/access/permissions/catalogue'

/**
 * Permission metadata
 * @typedef {Object} PermissionMeta
 * @property {PermissionName} name - Permission key
 * @property {string} group - Grouping key
 * @property {string} displayName - Display name
 * @property {string} description - Display description
 * @property {boolean} important - Destructive or sensitive
 * @property {PermissionName} [parent] - Page permission this one refines
 */

export interface PermissionMeta {
  name: PermissionName
  group: string
  displayName: string
  description: string
  important: boolean
  parent?: PermissionName
}

/**
 * Permission group keys
 * @type {Record<string, string>}
 */

export const PermissionGroups = {
  Members: 'members',
  Projects: 'projects',
  Tasks: 'tasks',
  Meetings: 'meetings',
  Absences: 'absences',
  Calendar: 'calendar',
  Livecon: 'livecon',
  Live: 'live',
  Sanctions: 'sanctions',
  Recruitment: 'recruitment',
  Academy: 'academy',
  Legacy: 'legacy',
  Teams: 'teams',
  Configuration: 'configuration',
  Access: 'access',
  Play: 'play',
  Unban: 'unban',
  Intelligence: 'intelligence',
} as const

export type PermissionGroup = (typeof PermissionGroups)[keyof typeof PermissionGroups]
