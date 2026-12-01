import type { FormValues } from '@/types/content/forms'
import type { MeetingAudienceName } from '@/utils/constants/organisation/workflow'
import type { WorkAuthorship, WorkTag, WorkPerson } from '@/types/organisation/work'

/**
 * Card of the meeting board
 * @typedef {Object} MeetingSummary
 * @property {string} id - Meeting identifier
 * @property {string} title - Meeting title
 * @property {string | null} emoji - Glyph drawn before the title
 * @property {string | null} introduction - Opening words
 * @property {string | null} outro - Closing words
 * @property {string | null} minutes - Meeting minutes
 * @property {string | null} columnId - Workflow state identifier
 * @property {WorkTag | null} state - Workflow state
 * @property {WorkTag[]} youtubers - YouTubers concerned
 * @property {WorkTag | null} project - Project it belongs to
 * @property {string | null} scheduledAt - ISO date and time, none while undecided
 * @property {boolean} isOverdue - Day gone by, meeting not done
 * @property {number | null} durationMin - Length in minutes
 * @property {MeetingAudienceName} audience - Who is expected
 * @property {WorkPerson[]} leads - Main attendees
 * @property {WorkPerson[]} assistants - Assisting attendees
 * @property {WorkPerson[]} participants - Attending moderators
 * @property {number} position - Order inside its column
 * @property {FormValues} values - Values feeding the edit form
 */

export interface MeetingSummary extends WorkAuthorship {
  id: string
  title: string
  emoji: string | null
  introduction: string | null
  outro: string | null
  minutes: string | null
  columnId: string | null
  state: WorkTag | null
  youtubers: WorkTag[]
  project: WorkTag | null
  scheduledAt: string | null
  isOverdue: boolean
  durationMin: number | null
  audience: MeetingAudienceName
  leads: WorkPerson[]
  assistants: WorkPerson[]
  participants: WorkPerson[]
  position: number
  values: FormValues
}

/**
 * Point covered during a meeting
 * @typedef {Object} MeetingTopicEntry
 * @property {string} id - Topic identifier
 * @property {string} emoji - Glyph drawn before the title
 * @property {string} title - Topic title
 * @property {string | null} body - Markdown notes
 * @property {number} position - Order inside the meeting
 * @property {FormValues} values - Values feeding the edit form
 */

export interface MeetingTopicEntry {
  id: string
  emoji: string
  title: string
  body: string | null
  position: number
  values: FormValues
}

/**
 * Full meeting file
 * @typedef {Object} MeetingDetail
 * @property {MeetingSummary} summary - Board level fields
 * @property {MeetingTopicEntry[]} topics - Points covered
 */

export interface MeetingDetail {
  summary: MeetingSummary
  topics: MeetingTopicEntry[]
}

/**
 * Where a meeting sits on the calendar: one entry, or a period with its slots
 * @typedef {Object} MeetingCalendarView
 * @property {'single' | 'series'} shape - One entry, or a period holding several
 * @property {string} title - Entry or period title
 * @property {string} startsAt - ISO first moment
 * @property {string | null} endsAt - ISO last moment
 * @property {string | null} entryId - The entry, for a single one
 * @property {{ day: string, taken: number, total: number }[]} days - Slots of each day, for a period
 */

export interface MeetingCalendarView {
  shape: 'single' | 'series'
  title: string
  startsAt: string
  endsAt: string | null
  entryId: string | null
  days: { day: string; taken: number; total: number }[]
}
