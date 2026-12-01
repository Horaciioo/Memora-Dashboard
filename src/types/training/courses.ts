import type { MaturityName } from '@/declarations/maturity/registries'
import type { CourseSurface, CourseTrack } from '@/declarations/academy/curriculum/types'
import type { FormValues } from '@/types/content/forms'
import type {
  AcademyPeriodName,
  TrainingStatusName,
  TrainingBlockKindName,
} from '@/utils/constants/access/hierarchy'

/**
 * One training on a junior's own progression page
 * @typedef {Object} MyTrainingView
 * @property {string} id - Training identifier
 * @property {string} name - Training name
 * @property {string | null} summary - What the training covers
 * @property {AcademyPeriodName | null} period - Academy period
 * @property {boolean} mandatory - Required to progress
 * @property {TrainingStatusName} status - Lifecycle state
 * @property {number} attempts - Times restarted
 * @property {string | null} startedAt - ISO date first started
 * @property {string | null} completedAt - ISO date completed
 * @property {string | null} abandonedAt - ISO date abandoned
 */

export interface MyTrainingView {
  id: string
  name: string
  summary: string | null
  period: AcademyPeriodName | null
  mandatory: boolean
  status: TrainingStatusName
  attempts: number
  startedAt: string | null
  completedAt: string | null
  abandonedAt: string | null
}

/**
 * Move a junior may apply to their own progression on one training
 * @typedef {'start' | 'resume' | 'restart' | 'abandon' | 'complete'} MyTrainingAction
 */

export type MyTrainingAction = 'start' | 'resume' | 'restart' | 'abandon' | 'complete'

/**
 * One offered answer to a quiz question
 * @typedef {Object} QuizChoiceView
 * @property {string} id - Choice identifier
 * @property {string} label - Display label
 * @property {boolean} correct - Counts toward the score
 * @property {number} position - Display order
 * @property {FormValues} values - Values feeding the edit form
 */

export interface QuizChoiceView {
  id: string
  label: string
  correct: boolean
  position: number
  values: FormValues
}

/**
 * One question of a quiz block
 * @typedef {Object} QuizQuestionView
 * @property {string} id - Question identifier
 * @property {string} prompt - Question text
 * @property {boolean} multiple - More than one correct choice
 * @property {number} position - Display order
 * @property {QuizChoiceView[]} choices - Offered answers
 * @property {FormValues} values - Values feeding the edit form
 */

export interface QuizQuestionView {
  id: string
  prompt: string
  multiple: boolean
  position: number
  choices: QuizChoiceView[]
  values: FormValues
}

/**
 * One piece of a chapter
 * @typedef {Object} TrainingBlockView
 * @property {string} id - Block identifier
 * @property {TrainingBlockKindName} kind - Written passage or quiz
 * @property {string | null} body - Markdown body
 * @property {number} position - Display order
 * @property {QuizQuestionView[]} questions - Quiz questions
 * @property {FormValues} values - Values feeding the edit form
 */

export interface TrainingBlockView {
  id: string
  kind: TrainingBlockKindName
  body: string | null
  position: number
  questions: QuizQuestionView[]
  values: FormValues
}

/**
 * One section of a training's content
 * @typedef {Object} TrainingChapterView
 * @property {string} id - Chapter identifier
 * @property {string} title - Display title
 * @property {number} position - Display order
 * @property {TrainingBlockView[]} blocks - Blocks under this chapter
 * @property {FormValues} values - Values feeding the edit form
 */

export interface TrainingChapterView {
  id: string
  title: string
  position: number
  blocks: TrainingBlockView[]
  values: FormValues
}

/**
 * One block on a junior's read of a training's content
 * @typedef {Object} ContentBlockView
 * @property {string} id - Block identifier
 * @property {TrainingBlockKindName} kind - Written passage or quiz
 * @property {string | null} body - Markdown body
 * @property {number} questionCount - Questions in the quiz
 * @property {boolean} answered - Every question already has an answer on file
 */

export interface ContentBlockView {
  id: string
  kind: TrainingBlockKindName
  body: string | null
  questionCount: number
  answered: boolean
}

/**
 * One chapter on a junior's read of a training's content
 * @typedef {Object} ContentChapterView
 * @property {string} id - Chapter identifier
 * @property {string} title - Display title
 * @property {ContentBlockView[]} blocks - Blocks under this chapter
 */

export interface ContentChapterView {
  id: string
  title: string
  blocks: ContentBlockView[]
}

/**
 * Saved state of one exercise
 * @typedef {Object} ExerciseProgress
 * @property {boolean} passed - Cleared
 * @property {number} score - Points earned on the last try
 * @property {number} max - Points available
 * @property {unknown} answer - Last answer sent
 */

export interface ExerciseProgress {
  passed: boolean
  score: number
  max: number
  answer: unknown
}

/**
 * Saved state of one course
 * @typedef {Object} CourseProgress
 * @property {Record<string, ExerciseProgress>} blocks - State per exercise key
 */

export interface CourseProgress {
  blocks: Record<string, ExerciseProgress>
}

/**
 * One course of the catalogue
 * @typedef {Object} CourseCard
 * @property {string} id - Training identifier
 * @property {string} key - Course key
 * @property {string} name - Title
 * @property {string} summary - What it teaches
 * @property {CourseTrack} track - Indispensable or secondary
 * @property {CourseSurface} surface - What it is about
 * @property {number} minutes - Expected length
 * @property {number} chapters - Chapters
 * @property {number} exercises - Exercises
 * @property {number} passed - Exercises cleared
 * @property {TrainingStatusName} status - Where the member stands
 * @property {boolean} isLocked - Not in its period yet
 * @property {boolean} [isUnavailable] - Not open to take yet
 * @property {boolean} [isTour] - The first visit, done by walking the pages
 */

export interface CourseCard {
  id: string
  key: string
  name: string
  summary: string
  track: CourseTrack
  surface: CourseSurface
  minutes: number
  chapters: number
  exercises: number
  passed: number
  status: TrainingStatusName
  isLocked: boolean
  isUnavailable?: boolean
  isTour?: boolean
  maturity?: MaturityName
}

/**
 * What a course reads from the database around its declared content
 * @typedef {Object} CourseContext
 * @property {{ admins: string[], responsables: string[] }} ladder - Names of the decision ladder
 * @property {CourseLiveconLevel[]} livecon - Levels with their panel offences
 * @property {string} creator - Creator the course is about
 */

export interface CourseContext {
  ladder: { admins: string[]; responsables: string[] }
  livecon: CourseLiveconLevel[]
  creator: string
}

/**
 * One livecon level as a course shows it
 * @typedef {Object} CourseLiveconLevel
 */

export interface CourseLiveconLevel {
  level: number
  name: string
  icon: string | null
  accent: string | null
  samples: { offense: string; measures: string[] }[]
}

/**
 * One written review
 * @typedef {Object} TrainingFeedbackComment
 * @property {string} id - Review identifier
 * @property {string} memberName - Author
 * @property {string | null} avatarUrl - Author portrait
 * @property {number} content - Content mark
 * @property {number} fluency - Fluency mark
 * @property {string} comment - Written comment
 * @property {string} createdAt - ISO date
 */

export interface TrainingFeedbackComment {
  id: string
  memberName: string
  avatarUrl: string | null
  content: number
  fluency: number
  comment: string
  createdAt: string
}

/**
 * Reviews of one training
 * @typedef {Object} TrainingFeedbackSummary
 * @property {number} reviews - Reviews received
 * @property {number | null} content - Average content mark
 * @property {number | null} fluency - Average fluency mark
 * @property {TrainingFeedbackComment[]} comments - Latest comments
 */

export interface TrainingFeedbackSummary {
  reviews: number
  content: number | null
  fluency: number | null
  comments: TrainingFeedbackComment[]
}
