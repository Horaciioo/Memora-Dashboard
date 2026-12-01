import type { ParkourPhase } from '@/core/lib/academy/journey/parkour'
import type { RecruitmentStatusName } from '@/utils/constants/organisation/recruitment'
import type { FormValues } from '@/types/content/forms'
import type { WorkPerson } from '@/types/organisation/work'
import type {
  AcademyJuniorStatusName,
  AcademyPeriodName,
  AcademySessionStatusName,
  AcademyStageName,
  NoteKindName,
  ObjectiveStatusName,
  ReviewAdviceName,
  ReviewStatusName,
} from '@/utils/constants/access/hierarchy'

/**
 * Entry programme a junior is placed into
 * @typedef {Object} JuniorDispositif
 * @property {string} id - Dispositif identifier
 * @property {string} name - Display name
 * @property {string | null} accent - Colour token
 */

export interface JuniorDispositif {
  id: string
  name: string
  accent: string | null
}

/**
 * Function a session is scoped to
 * @typedef {Object} SessionFunction
 * @property {string} id - Function identifier
 * @property {string} name - Display name
 * @property {string | null} summary - Surface the function covers
 * @property {string | null} accent - Colour token
 * @property {string | null} icon - Glyph key
 */

export interface SessionFunction {
  id: string
  name: string
  summary: string | null
  accent: string | null
  icon: string | null
}

/**
 * Training status of one junior
 * @typedef {Object} JuniorTraining
 * @property {string} id - Training identifier
 * @property {string} name - Training name
 * @property {AcademyPeriodName | null} period - Academy period
 * @property {boolean} mandatory - Required to progress
 * @property {string | null} completedAt - ISO completion date
 * @property {string | null} validatorName - Who validated it
 * @property {{ passed: number, total: number } | null} exercises - Exercises cleared
 */

export interface JuniorTraining {
  id: string
  name: string
  period: AcademyPeriodName | null
  mandatory: boolean
  completedAt: string | null
  validatorName: string | null
  exercises: { passed: number; total: number } | null
}

/**
 * Campaign feeding a promotion
 * @typedef {Object} SessionRecruitment
 * @property {string} id - Campaign identifier
 * @property {string} name - Campaign name
 * @property {RecruitmentStatusName} status - Campaign status
 * @property {string} youtuberId - Creator recruited for
 * @property {string} creator - Creator name
 * @property {string | null} creatorImage - Portrait of the creator
 * @property {WorkPerson[]} responsables - Moderators carrying the campaign
 * @property {WorkPerson[]} recruiters - Moderators leading interviews
 */

export interface SessionRecruitment {
  id: string
  name: string
  status: RecruitmentStatusName
  youtuberId: string
  creator: string
  creatorImage: string | null
  responsables: WorkPerson[]
  recruiters: WorkPerson[]
}

/**
 * Session listed on the academy board
 * @typedef {Object} SessionSummary
 * @property {string} id - Session identifier
 * @property {number} number - Rank among the sessions of its function
 * @property {SessionFunction} function - Function the session is scoped to
 * @property {string} startsAt - ISO start date
 * @property {string | null} endsAt - ISO end date
 * @property {AcademySessionStatusName} status - Lifecycle state
 * @property {string | null} secondPeriodAt - ISO moment the second period opened
 * @property {WorkPerson[]} referents - Moderators holding the referent seat
 * @property {number} juniorCount - Juniors inside
 * @property {string | null} inviteToken - Token of the active admission link
 * @property {ParkourPhase[]} phases - Phase of every junior, furthest along first
 * @property {SessionRecruitment | null} recruitment - Campaign feeding the promotion
 * @property {boolean} awaitingRecruitment - Held back by a campaign still running
 * @property {FormValues} values - Values feeding the edit form
 */

export interface SessionSummary {
  id: string
  number: number
  function: SessionFunction
  startsAt: string
  endsAt: string | null
  status: AcademySessionStatusName
  secondPeriodAt: string | null
  referents: WorkPerson[]
  juniorCount: number
  inviteToken: string | null
  phases: ParkourPhase[]
  recruitment: SessionRecruitment | null
  awaitingRecruitment: boolean
  values: FormValues
}

/**
 * Junior followed inside one session
 * @typedef {Object} JuniorView
 * @property {string} id - Junior identifier
 * @property {string} sessionId - Session identifier
 * @property {string} accountId - Moderator identifier
 * @property {string} displayName - Display name
 * @property {string | null} avatarUrl - Portrait
 * @property {JuniorDispositif | null} dispositif - Entry programme
 * @property {string | null} confirmedAt - ISO date the junior confirmed their file
 * @property {AcademyJuniorStatusName} status - Outcome so far
 * @property {AcademyStageName} stage - Current phase of the PIM
 * @property {ParkourPhase} phase - Where the junior stands on the journey
 * @property {ParkourPhase} progress - Furthest phase reached, whatever the outcome
 * @property {WorkPerson | null} referent - Referent in charge
 * @property {string} startedAt - ISO arrival date
 * @property {string | null} validatedAt - ISO validation date
 * @property {number} liveCount - Lives already covered
 * @property {number} bonusLives - Extra lives opened by a bonus decision
 * @property {JuniorTraining[]} trainings - Training progression
 * @property {number} completedCount - Trainings validated
 * @property {number} mandatoryPending - Mandatory trainings still open
 * @property {number} reviewCount - Voice check-ins written
 * @property {FormValues} values - Values feeding the edit form
 */

export interface JuniorView {
  id: string
  sessionId: string
  accountId: string
  displayName: string
  avatarUrl: string | null
  dispositif: JuniorDispositif | null
  confirmedAt: string | null
  status: AcademyJuniorStatusName
  stage: AcademyStageName
  phase: ParkourPhase
  progress: ParkourPhase
  referent: WorkPerson | null
  startedAt: string
  validatedAt: string | null
  liveCount: number
  bonusLives: number
  trainings: JuniorTraining[]
  completedCount: number
  mandatoryPending: number
  reviewCount: number
  values: FormValues
}

/**
 * Competency grade of one junior on one skill
 * @typedef {Object} JuniorSkillView
 * @property {string} skillId - Skill identifier
 * @property {string} name - Skill name
 * @property {string | null} description - What the skill covers
 * @property {string} categoryId - Category identifier
 * @property {string} categoryName - Category name
 * @property {string | null} categoryAccent - Colour token
 * @property {number} percent - Mastery reached
 * @property {string | null} validatorName - Who last moved it
 * @property {string | null} updatedAt - ISO date of the last change
 */

export interface JuniorSkillView {
  skillId: string
  name: string
  description: string | null
  categoryId: string
  categoryName: string
  categoryAccent: string | null
  percent: number
  validatorName: string | null
  updatedAt: string | null
}

/**
 * Trace kept on a junior's FSI
 * @typedef {Object} JuniorNoteView
 * @property {string} id - Note identifier
 * @property {AcademyStageName} stage - Phase it was written at
 * @property {NoteKindName} kind - Positive or negative
 * @property {string} body - Written trace
 * @property {string | null} authorName - Who wrote it
 * @property {string | null} authorAvatar - Portrait of who wrote it
 * @property {string} createdAt - ISO date
 * @property {FormValues} values - Values feeding the edit form
 */

export interface JuniorNoteView {
  id: string
  stage: AcademyStageName
  kind: NoteKindName
  body: string
  authorName: string | null
  authorAvatar: string | null
  createdAt: string
  values: FormValues
}

/**
 * Personal objective of a junior
 * @typedef {Object} JuniorObjectiveView
 * @property {string} id - Objective identifier
 * @property {string} title - Short intitulé
 * @property {string | null} description - Detail
 * @property {string | null} dueAt - ISO due date
 * @property {ObjectiveStatusName} status - Outcome so far
 * @property {number} position - Display order
 * @property {string | null} authorName - Who set it
 * @property {string | null} authorAvatar - Portrait of who wrote it
 * @property {FormValues} values - Values feeding the edit form
 */

export interface JuniorObjectiveView {
  id: string
  title: string
  description: string | null
  dueAt: string | null
  status: ObjectiveStatusName
  position: number
  authorName: string | null
  authorAvatar: string | null
  values: FormValues
}

/**
 * Written trace of one voice check-in
 * @typedef {Object} AcademyReviewView
 * @property {string} id - Review identifier
 * @property {AcademyStageName} stage - Phase this check-in belongs to
 * @property {string} heldAt - ISO date
 * @property {number | null} durationMinutes - How long the call lasted
 * @property {string | null} authorName - Who held it
 * @property {string | null} authorAvatar - Portrait of who wrote it
 * @property {string | null} feeling - Overall feeling
 * @property {string} summary - What moves
 * @property {ReviewAdviceName} advice - Outcome proposed by the Référent
 * @property {ReviewStatusName} status - Lifecycle of the check-in
 * @property {string | null} decidedByName - Who decided
 * @property {string | null} decidedAt - ISO decision date
 * @property {string | null} decisionNote - Note attached to the decision
 * @property {FormValues} values - Values feeding the edit form
 */

export interface AcademyReviewView {
  id: string
  stage: AcademyStageName
  heldAt: string
  durationMinutes: number | null
  authorName: string | null
  authorAvatar: string | null
  feeling: string | null
  summary: string
  advice: ReviewAdviceName
  // Outcome the responsable kept
  decision: ReviewAdviceName | null
  status: ReviewStatusName
  decidedByName: string | null
  decidedAt: string | null
  decisionNote: string | null
  values: FormValues
}

/**
 * Accepted candidate without a junior file yet
 * @typedef {Object} AwaitingCandidate
 * @property {string} id - Candidate identifier
 * @property {string} sessionId - Recruitment session
 * @property {string} name - Display name
 * @property {string | null} avatarUrl - Portrait
 */

export interface AwaitingCandidate {
  id: string
  sessionId: string
  name: string
  avatarUrl: string | null
}

/**
 * Everything one session screen needs
 * @typedef {Object} SessionDetail
 * @property {SessionSummary} summary - Session header
 * @property {JuniorView[]} juniors - Juniors inside
 * @property {AwaitingCandidate[]} awaiting - Accepted, not yet juniors
 */

export interface SessionDetail {
  summary: SessionSummary
  juniors: JuniorView[]
  awaiting: AwaitingCandidate[]
}
