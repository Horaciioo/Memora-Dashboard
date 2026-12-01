import type { FormValues } from '@/types/content/forms'
import type {
  WorkAuthorship,
  WorkTag,
  WorkPerson,
  CommunicationEntry,
} from '@/types/organisation/work'
import type { TaskSummary } from '@/types/organisation/tasks'
import type { MeetingSummary } from '@/types/organisation/meetings'

/**
 * Card of the project board
 * @typedef {Object} ProjectSummary
 * @property {string} id - Project identifier
 * @property {string} title - Project title
 * @property {string | null} emoji - Glyph drawn before the title
 * @property {string | null} description - Project description
 * @property {string | null} columnId - Workflow state identifier
 * @property {WorkTag | null} state - Workflow state
 * @property {WorkTag | null} priority - Priority
 * @property {WorkTag | null} platform - Platform
 * @property {WorkTag[]} youtubers - YouTubers concerned
 * @property {WorkPerson[]} leads - Project responsables
 * @property {WorkPerson[]} assistants - Project assistants
 * @property {string | null} deadline - ISO deadline
 * @property {boolean} isOverdue - Deadline gone by, work not done
 * @property {number} position - Order inside its column
 * @property {boolean} isSystem - Opened by the system for a recruitment and its academy
 * @property {boolean} isSeries - Opened for a series of annual reviews, deleted with everything it made
 * @property {number} communicationCount - Announcements written
 * @property {number} taskCount - Tasks attached
 * @property {number} meetingCount - Meetings attached
 * @property {FormValues} values - Values feeding the edit form
 */

export interface ProjectSummary extends WorkAuthorship {
  id: string
  title: string
  emoji: string | null
  description: string | null
  columnId: string | null
  state: WorkTag | null
  priority: WorkTag | null
  platform: WorkTag | null
  youtubers: WorkTag[]
  leads: WorkPerson[]
  assistants: WorkPerson[]
  deadline: string | null
  isOverdue: boolean
  position: number
  isSystem: boolean
  isSeries: boolean
  communicationCount: number
  taskCount: number
  meetingCount: number
  values: FormValues
}

/**
 * Full project file
 * @typedef {Object} ProjectDetail
 * @property {ProjectSummary} summary - Board level fields
 * @property {CommunicationEntry[]} communications - Announcements
 * @property {TaskSummary[]} tasks - Attached tasks
 * @property {MeetingSummary[]} meetings - Attached meetings
 */

export interface ProjectDetail {
  summary: ProjectSummary
  communications: CommunicationEntry[]
  tasks: TaskSummary[]
  meetings: MeetingSummary[]
}
