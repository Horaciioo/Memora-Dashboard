import type { MemberRoleName, MemberStatusName } from '@/utils/constants/access/hierarchy'
import type { FormValues } from '@/types/content/forms'

/**
 * What a member may read and change about themselves
 * @typedef {Object} ProfileDetail
 * @property {string} id - Memora identifier
 * @property {string} displayName - Display name
 * @property {string} discordId - Identifier used to sign in
 * @property {string | null} discordUsername - Discord username
 * @property {string | null} avatarUrl - Portrait
 * @property {string | null} bannerUrl - Discord profile banner
 * @property {MemberRoleName} role - Hierarchy level
 * @property {MemberStatusName} status - Membership status
 * @property {string | null} academyDispositif - Dispositif of the active FSI
 * @property {string | null} division - Division name
 * @property {string[]} youtubers - Assigned creators
 * @property {string | null} primaryFunctions - Principal functions
 * @property {string | null} secondaryFunctions - Secondary functions
 * @property {string} joinedAt - Day the member arrived
 * @property {FormValues} values - Values feeding the editable form
 */

export interface ProfileDetail {
  id: string
  displayName: string
  discordId: string
  discordUsername: string | null
  avatarUrl: string | null
  bannerUrl: string | null
  role: MemberRoleName
  status: MemberStatusName
  academyDispositif: string | null
  division: string | null
  youtubers: string[]
  primaryFunctions: string | null
  secondaryFunctions: string | null
  joinedAt: string
  values: FormValues
}

/**
 * One open session of the signed-in member
 * @typedef {Object} AccountSession
 * @property {string} id - Session identifier
 * @property {string | null} userAgent - Client that opened it
 * @property {string} createdAt - Opening moment
 * @property {string} lastUsedAt - Last use
 * @property {string} expiresAt - Expiry moment
 * @property {boolean} isCurrent - Session answering this page
 */

export interface AccountSession {
  id: string
  userAgent: string | null
  createdAt: string
  lastUsedAt: string
  expiresAt: string
  isCurrent: boolean
}
