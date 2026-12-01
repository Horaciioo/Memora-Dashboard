import type { CommunicationStatus } from '@prisma/client'
import type { FormValues } from '@/types/content/forms'
import type { WorkPerson } from '@/types/organisation/work'

/**
 * Where an announcement was written
 * @typedef {'project' | 'free' | 'departure' | 'recruitment'} AnnouncementSource
 */

export type AnnouncementSource = 'project' | 'free' | 'departure' | 'recruitment'

/**
 * Row of the announcements page, written here or a pointer back to where it was written
 * @typedef {Object} AnnouncementRow
 * @property {string} id - Row identifier, prefixed by its source
 * @property {string} columnId - Board column, the status
 * @property {AnnouncementSource} source - Where it was written
 * @property {string} title - Announcement title
 * @property {CommunicationStatus} status - Writing progress
 * @property {string} origin - Name of the project, member or session it belongs to
 * @property {string | null} projectId - Project it is written for
 * @property {string | null} platformId - Platform it is posted on
 * @property {string} at - ISO announcement date, creation date while unpublished
 * @property {WorkPerson | null} person - Who it names or who wrote it
 * @property {string | null} href - Page it can be edited on, null for an announcement written here
 * @property {FormValues | null} values - Values feeding the edit form, null when edited elsewhere
 */

export interface AnnouncementRow {
  id: string
  columnId: string
  source: AnnouncementSource
  title: string
  status: CommunicationStatus
  origin: string
  projectId: string | null
  platformId: string | null
  at: string
  person: WorkPerson | null
  href: string | null
  values: FormValues | null
}
