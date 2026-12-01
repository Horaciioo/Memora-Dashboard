import type { WorkPerson } from '@/types/organisation/work'
import type { MemberRoleName } from '@/utils/constants/access/hierarchy'

/**
 * Function creators make teams
 * @typedef {Object} CreatorTeamFunction
 * @property {string} id - Function identifier
 * @property {string} name - Function name
 * @property {string | null} icon - Glyph key
 * @property {string | null} accent - Colour
 * @property {boolean} isPrimary - Principal function
 * @property {boolean} isEnabled - Team switched on
 */

export interface CreatorTeamFunction {
  id: string
  name: string
  icon: string | null
  accent: string | null
  isPrimary: boolean
  isEnabled: boolean
}

/**
 * Creator member with their teams
 * @typedef {Object} CreatorTeamMember
 * @property {WorkPerson} person - Who it is
 * @property {MemberRoleName} role - Hierarchy level
 * @property {string[]} functionIds - Functions of the teams joined
 */

export interface CreatorTeamMember {
  person: WorkPerson
  role: MemberRoleName
  functionIds: string[]
}

/**
 * Creator page reads about teams
 * @typedef {Object} CreatorTeamData
 * @property {CreatorTeamFunction[]} functions - Functions offered
 * @property {CreatorTeamMember[]} members - Moderators of the creator
 */

export interface CreatorTeamData {
  functions: CreatorTeamFunction[]
  members: CreatorTeamMember[]
}
