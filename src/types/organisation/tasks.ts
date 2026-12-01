import type { FormValues } from '@/types/content/forms'
import type { WorkAuthorship, WorkTag, WorkPerson } from '@/types/organisation/work'

/**
 * Card of the task board
 * @typedef {Object} TaskSummary
 * @property {string} id - Task identifier
 * @property {string} title - Task title
 * @property {string | null} emoji - Glyph drawn before the title
 * @property {string | null} description - Task description
 * @property {string | null} columnId - Workflow state identifier
 * @property {WorkTag | null} state - Workflow state
 * @property {WorkTag | null} priority - Priority
 * @property {WorkTag[]} youtubers - YouTubers concerned
 * @property {WorkTag | null} project - Project it belongs to
 * @property {WorkPerson | null} owner - Task owner
 * @property {string | null} dueDate - ISO due date
 * @property {boolean} isOverdue - Date gone by, work not done
 * @property {boolean} isDone - Ticked off
 * @property {boolean} isSystem - Opened and kept by the system
 * @property {string | null} href - Page a system task leads to
 * @property {number} position - Order inside its column
 * @property {FormValues} values - Values feeding the edit form
 */

export interface TaskSummary extends WorkAuthorship {
  id: string
  title: string
  emoji: string | null
  description: string | null
  columnId: string | null
  state: WorkTag | null
  priority: WorkTag | null
  youtubers: WorkTag[]
  project: WorkTag | null
  owner: WorkPerson | null
  dueDate: string | null
  isOverdue: boolean
  isDone: boolean
  isSystem: boolean
  href: string | null
  position: number
  values: FormValues
}
