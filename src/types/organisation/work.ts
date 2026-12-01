import type { CommunicationStatus } from '@prisma/client'
import type { FormValues } from '@/types/content/forms'
import type { WorkflowPhaseName } from '@/utils/constants/organisation/workflow'

/**
 * Reference pointed at by a work item
 * @typedef {Object} WorkTag
 * @property {string} id - Row identifier
 * @property {string} label - Display label
 * @property {string | null} accent - Colour token
 * @property {WorkflowPhaseName} [phase] - Lifecycle bucket of a workflow state
 */

export interface WorkTag {
  id: string
  label: string
  accent: string | null
  phase?: WorkflowPhaseName
  // Creator portrait
  image?: string | null
  // Project glyph
  emoji?: string | null
}

/**
 * Member shown on a work item
 * @typedef {Object} WorkPerson
 * @property {string} id - Account identifier
 * @property {string} name - Display name
 * @property {string | null} src - Portrait
 */

export interface WorkPerson {
  id: string
  name: string
  src: string | null
}

/**
 * Who touched a record and when
 * @typedef {Object} WorkAuthorship
 * @property {WorkPerson | null} createdBy - Who opened it
 * @property {string} createdAt - ISO creation
 * @property {WorkPerson | null} updatedBy - Who last edited it
 * @property {string} updatedAt - ISO last edit
 */

export interface WorkAuthorship {
  createdBy: WorkPerson | null
  createdAt: string
  updatedBy: WorkPerson | null
  updatedAt: string
}

/**
 * Announcement written for a project
 * @typedef {Object} CommunicationEntry
 * @property {string} id - Announcement identifier
 * @property {string} title - Announcement title
 * @property {string} body - Markdown body
 * @property {WorkTag | null} platform - Platform it is posted on
 * @property {string | null} authorName - Who wrote it
 * @property {string | null} authorAvatar - Portrait of who wrote it
 * @property {CommunicationStatus} status - Writing progress
 * @property {string | null} publishedAt - ISO publication date
 * @property {FormValues} values - Values feeding the edit form
 */

export interface CommunicationEntry {
  id: string
  title: string
  body: string
  platform: WorkTag | null
  authorName: string | null
  authorAvatar: string | null
  status: CommunicationStatus
  publishedAt: string | null
  values: FormValues
}

/**
 * Pages holding a late item of the member
 * @typedef {Object} OverdueFlags
 * @property {boolean} projects - A project of theirs is late
 * @property {boolean} tasks - A task of theirs is late
 * @property {boolean} meetings - A meeting of theirs is late
 */

export interface OverdueFlags {
  projects: boolean
  tasks: boolean
  meetings: boolean
}
