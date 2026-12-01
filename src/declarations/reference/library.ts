import dispositifs from '@/configurations/reference/schemes.json'
import { EVENT_TEMPLATE_FILES } from '@/declarations/reference/eventTemplates'
import networks from '@/configurations/reference/networks.json'
import platforms from '@/configurations/reference/platforms.json'
import skills from '@/configurations/reference/skills.json'
import states from '@/configurations/reference/states.json'
import type {
  CalendarKindName,
  EventPurposeName,
  EventVisibilityName,
  WorkflowPhaseName,
} from '@/utils/constants/organisation/workflow'

/**
 * Status a project
 * @typedef {Object} LibraryState
 * @property {string} scope - Record it applies to
 * @property {string} name - Display name
 * @property {string | null} accent - Colour
 * @property {WorkflowPhaseName} phase - Phase it stands for
 * @property {boolean} isDefault - Given to a new record
 */

export interface LibraryState {
  scope: 'PROJECT' | 'TASK' | 'MEETING'
  name: string
  accent: string | null
  phase: WorkflowPhaseName
  isDefault: boolean
}

/**
 * Platform a project starts on
 * @typedef {Object} LibraryPlatform
 * @property {string} name - Display name
 * @property {string | null} accent - Colour
 */

export interface LibraryPlatform {
  name: string
  accent: string | null
}

/**
 * Social network a member can link
 * @typedef {Object} LibraryNetwork
 * @property {string} name - Display name
 * @property {string} urlPrefix - Start of every profile link
 * @property {string | null} accent - Colour
 * @property {boolean} required - Every member must give one
 */

export interface LibraryNetwork {
  name: string
  urlPrefix: string
  accent: string | null
  required: boolean
}

/**
 * Calendar template an entry can start from
 * @typedef {Object} LibraryEventTemplate
 * @property {string} name - Display name
 * @property {CalendarKindName} kind - Shape it draws as
 * @property {string | null} summary - Supporting line
 * @property {string | null} accent - Colour
 * @property {EventVisibilityName} visibility - Who sees it
 * @property {number | null} defaultMinutes - Usual length
 * @property {boolean} allDay - Spans whole days
 * @property {EventPurposeName} [purpose] - What the academy reads it as
 * @property {string} [icon] - Glyph key
 * @property {'RECRUITMENT' | 'ACADEMY'} [linksTo] - Session kind the model needs
 * @property {number} [slotMinutes] - Length of the slots the model opens
 * @property {string} [category] - Theme the picker files it under
 * @property {boolean} [rollCall] - Presence is always asked
 * @property {'EVERYONE' | 'ADMINISTRATION' | 'DISCORD' | 'TWITCH'} [meetingAudience] - Audience of the card filed on the Réunions page
 * @property {'TWITCH' | 'YOUTUBE'} [platform] - Platform a live model opens on
 * @property {string} [functionName] - Function whose team a team meeting convenes
 * @property {number} [weekday] - Day proposed, 1 for Monday
 * @property {string} [startTime] - Wall clock proposed
 */

export interface LibraryEventTemplate {
  name: string
  kind: CalendarKindName
  summary: string | null
  accent: string | null
  visibility: EventVisibilityName
  defaultMinutes: number | null
  allDay: boolean
  purpose?: EventPurposeName
  icon?: string
  linksTo?: 'RECRUITMENT' | 'ACADEMY'
  slotMinutes?: number
  category?: string
  rollCall?: boolean
  meetingAudience?: 'EVERYONE' | 'ADMINISTRATION' | 'DISCORD' | 'TWITCH'
  platform?: 'TWITCH' | 'YOUTUBE'
  functionName?: string
  weekday?: number
  startTime?: string
}

/**
 * Track a junior can be placed on
 * @typedef {Object} LibraryDispositif
 * @property {string} name - Display name
 * @property {string | null} summary - Supporting line
 * @property {string | null} accent - Colour
 */

export interface LibraryDispositif {
  name: string
  summary: string | null
  accent: string | null
}

/**
 * Skill of a junior
 * @typedef {Object} LibrarySkill
 * @property {string} name - Display name
 * @property {string} description - What it covers
 * @property {string | null} function - Function it belongs to
 * @property {string | null} dispositif - Track it belongs to
 */

export interface LibrarySkill {
  name: string
  description: string
  function: string | null
  dispositif: string | null
}

/**
 * Family of skills
 * @typedef {Object} LibrarySkillCategory
 * @property {string} name - Display name
 * @property {string | null} accent - Colour
 * @property {LibrarySkill[]} skills - Skills of the family
 */

export interface LibrarySkillCategory {
  name: string
  accent: string | null
  skills: LibrarySkill[]
}

/**
 * Statuses
 * @type {readonly LibraryState[]}
 */

export const LIBRARY_STATES = states as readonly LibraryState[]

/**
 * Social networks
 * @type {readonly LibraryNetwork[]}
 */

export const LIBRARY_NETWORKS = networks as readonly LibraryNetwork[]

/**
 * Platforms declared in code
 * @type {readonly LibraryPlatform[]}
 */

export const LIBRARY_PLATFORMS = platforms as readonly LibraryPlatform[]

/**
 * Calendar templates
 * @type {readonly LibraryEventTemplate[]}
 */

export const LIBRARY_EVENT_TEMPLATES = EVENT_TEMPLATE_FILES as readonly LibraryEventTemplate[]

/**
 * Models the library no longer carries, archived on the next sync
 * @type {readonly string[]}
 */

export const RETIRED_EVENT_TEMPLATES: readonly string[] = [
  'Live',
  'Période de recrutement',
  'Événement communautaire',
  'Point responsables',
  'Réunion d’équipe',
]

/**
 * Tracks
 * @type {readonly LibraryDispositif[]}
 */

export const LIBRARY_DISPOSITIFS = dispositifs as readonly LibraryDispositif[]

/**
 * Skill families
 * @type {readonly LibrarySkillCategory[]}
 */

export const LIBRARY_SKILL_CATEGORIES = skills as readonly LibrarySkillCategory[]

/**
 * Names of the skills declared in code
 * @type {readonly string[]}
 */

export const LIBRARY_SKILL_NAMES: readonly string[] = LIBRARY_SKILL_CATEGORIES.flatMap((category) =>
  category.skills.map((skill) => skill.name)
)
