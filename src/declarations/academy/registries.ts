import { createRegistry } from '@/core/lib/registry'
import {
  AcademyJuniorStatuses,
  AcademySessionStatuses,
  AcademyStages,
  StepOwners,
  NoteKinds,
  ObjectiveStatuses,
  ReviewAdvices,
  ReviewStatuses,
} from '@/utils/constants/training/academy'
import { TrainingStatuses, TrainingBlockKinds } from '@/utils/constants/training/courses'
import { LegacyStatuses } from '@/utils/constants/training/legacy'
import type {
  AcademyJuniorStatusName,
  AcademySessionStatusName,
  AcademyStageName,
  StepOwnerName,
  NoteKindName,
  ObjectiveStatusName,
  ReviewAdviceName,
  ReviewStatusName,
  TrainingStatusName,
  TrainingBlockKindName,
  LegacyStatusName,
} from '@/utils/constants/access/hierarchy'
import type {
  CourseSurface,
  CourseTrack,
  ExerciseBlock,
} from '@/declarations/academy/curriculum/types'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import type { Tone } from '@/declarations/ui/theme/shared'
import { PresenceOutcomes } from '@/utils/constants/organisation/meetings'
import type { PresenceOutcomeName } from '@/utils/constants/organisation/workflow'

/**
 * Labelled option carrying a colour token
 * @typedef {Object} AcademyOption
 * @property {string} label - Display label
 * @property {string} [summary] - Supporting line
 * @property {string} accent - Colour token
 */

interface AcademyOption {
  label: string
  summary?: string
  accent: string
  icon?: IconName
}

const SESSION_STATUS_MAP: Record<AcademySessionStatusName, AcademyOption> = {
  [AcademySessionStatuses.Draft]: { label: 'Planifiée', accent: 'neutral' },
  [AcademySessionStatuses.Open]: { label: 'Admissions ouvertes', accent: 'warning' },
  [AcademySessionStatuses.Running]: { label: 'En cours', accent: 'success' },
  [AcademySessionStatuses.Closed]: { label: 'Clôturée', accent: 'info' },
  [AcademySessionStatuses.Archived]: { label: 'Archivée', accent: 'neutral' },
}

export const ACADEMY_SESSION_STATUS_REGISTRY = createRegistry(SESSION_STATUS_MAP)

/**
 * State of a planned promotion held back by its campaign
 * @type {AcademyOption}
 */

export const AWAITING_RECRUITMENT_OPTION: AcademyOption = {
  label: 'En attente de fin de Recrutement',
  accent: 'caution',
}

const JUNIOR_STATUS_MAP: Record<AcademyJuniorStatusName, AcademyOption> = {
  [AcademyJuniorStatuses.Active]: { label: 'En formation', accent: 'warning' },
  [AcademyJuniorStatuses.Validated]: { label: 'Validé', accent: 'success' },
  [AcademyJuniorStatuses.Stopped]: { label: 'Destitué', accent: 'danger' },
  [AcademyJuniorStatuses.Resigned]: { label: 'Démissionnaire', accent: 'neutral' },
}

export const ACADEMY_JUNIOR_STATUS_REGISTRY = createRegistry(JUNIOR_STATUS_MAP)

const STAGE_MAP: Record<AcademyStageName, AcademyOption> = {
  [AcademyStages.Preparation]: { label: 'Préparation', accent: 'neutral' },
  [AcademyStages.Discovery]: { label: 'Période 1', accent: 'info' },
  [AcademyStages.ReviewOne]: { label: 'Bilan de 1ère phase', accent: 'warning' },
  [AcademyStages.Practice]: { label: 'Période 2', accent: 'brand' },
  [AcademyStages.ReviewFinal]: { label: 'Bilan de 2e phase', accent: 'warning' },
  [AcademyStages.Bonus]: { label: 'Période 3', accent: 'caution' },
}

export const ACADEMY_STAGE_REGISTRY = createRegistry(STAGE_MAP)

const STEP_OWNER_MAP: Record<StepOwnerName, AcademyOption> = {
  [StepOwners.Responsable]: { label: 'Responsable', accent: 'warning', icon: 'flame' },
  [StepOwners.Referents]: { label: 'Référents', accent: 'brand', icon: 'functionReferent' },
  [StepOwners.Both]: { label: 'Responsable + Référents', accent: 'info', icon: 'teams' },
  [StepOwners.Junior]: { label: 'Junior', accent: 'success', icon: 'academy' },
}

export const STEP_OWNER_REGISTRY = createRegistry(STEP_OWNER_MAP)

const NOTE_KIND_MAP: Record<NoteKindName, AcademyOption> = {
  [NoteKinds.Positive]: { label: 'Positive', accent: 'success' },
  [NoteKinds.Negative]: { label: 'Négative', accent: 'danger' },
}

export const NOTE_KIND_REGISTRY = createRegistry(NOTE_KIND_MAP)

const OBJECTIVE_STATUS_MAP: Record<ObjectiveStatusName, AcademyOption> = {
  [ObjectiveStatuses.Open]: { label: 'En cours', accent: 'warning' },
  [ObjectiveStatuses.Reached]: { label: 'Atteint', accent: 'success' },
  [ObjectiveStatuses.Missed]: { label: 'Manqué', accent: 'danger' },
}

export const OBJECTIVE_STATUS_REGISTRY = createRegistry(OBJECTIVE_STATUS_MAP)

const REVIEW_ADVICE_MAP: Record<ReviewAdviceName, AcademyOption> = {
  [ReviewAdvices.Pass]: { label: 'Pour son officialisation', accent: 'success' },
  [ReviewAdvices.Bonus]: { label: 'Préconise une 3e période', accent: 'info' },
  [ReviewAdvices.Stop]: { label: 'Contre son officialisation', accent: 'danger' },
}

export const REVIEW_ADVICE_REGISTRY = createRegistry(REVIEW_ADVICE_MAP)

const REVIEW_STATUS_MAP: Record<ReviewStatusName, AcademyOption> = {
  [ReviewStatuses.Draft]: { label: 'Brouillon', accent: 'neutral' },
  [ReviewStatuses.Submitted]: { label: 'Soumis', accent: 'warning' },
  [ReviewStatuses.Validated]: { label: 'Validé', accent: 'success' },
  [ReviewStatuses.Rejected]: { label: 'Refusé', accent: 'danger' },
}

export const REVIEW_STATUS_REGISTRY = createRegistry(REVIEW_STATUS_MAP)

const TRAINING_STATUS_MAP: Record<TrainingStatusName, AcademyOption> = {
  [TrainingStatuses.NotStarted]: { label: 'Non commencée', accent: 'neutral' },
  [TrainingStatuses.InProgress]: { label: 'En cours', accent: 'warning' },
  [TrainingStatuses.Done]: { label: 'Terminée', accent: 'success' },
  [TrainingStatuses.Abandoned]: { label: 'Abandonnée', accent: 'danger' },
}

export const TRAINING_STATUS_REGISTRY = createRegistry(TRAINING_STATUS_MAP)

// Label, colour and glyph of a block
interface BlockKindOption {
  label: string
  accent: string
  icon: IconName
}

const BLOCK_KIND_MAP: Record<TrainingBlockKindName, BlockKindOption> = {
  [TrainingBlockKinds.Text]: { label: 'Texte', accent: 'neutral', icon: 'note' },
  [TrainingBlockKinds.Quiz]: { label: 'Quiz', accent: 'brand', icon: 'confirm' },
}

export const TRAINING_BLOCK_KIND_REGISTRY = createRegistry(BLOCK_KIND_MAP)

/**
 * Surface metadata of a course
 * @typedef {Object} CourseSurfaceOption
 * @property {string} label - Display name
 * @property {IconName} icon - Glyph
 */

interface CourseSurfaceOption {
  label: string
  icon: IconName
}

const COURSE_SURFACE_MAP: Record<CourseSurface, CourseSurfaceOption> = {
  general: { label: 'Général', icon: 'academy' },
  twitch: { label: 'Twitch', icon: 'functionLive' },
  youtube: { label: 'YouTube', icon: 'youtuber' },
  lives: { label: 'Lives', icon: 'functionLive' },
  discord: { label: 'Discord', icon: 'functionDiscord' },
}

export const COURSE_SURFACE_REGISTRY = createRegistry(COURSE_SURFACE_MAP)

/**
 * Period a course opens in
 * @type {Record<CourseTrack, number>}
 */

export const COURSE_PERIODS: Record<CourseTrack, number> = {
  indispensable: 1,
  secondary: 2,
  legacy: 2,
}

/**
 * Metadata of one exercise kind
 * @typedef {Object} CourseKindOption
 * @property {string} label - Display name
 * @property {IconName} icon - Glyph
 */

interface CourseKindOption {
  label: string
  icon: IconName
}

const COURSE_KIND_MAP: Record<ExerciseBlock['kind'], CourseKindOption> = {
  quiz: { label: 'QCM', icon: 'help' },
  fill: { label: 'Texte à trous', icon: 'paragraph' },
  sort: { label: 'Classement', icon: 'filter' },
  order: { label: 'Remise en ordre', icon: 'sort' },
  simulation: { label: 'Simulation', icon: 'flash' },
  case: { label: 'Étude de cas', icon: 'note' },
  command: { label: 'Commande', icon: 'key' },
  scene: { label: 'Cas d’étude', icon: 'stream' },
  compareRuns: { label: 'Simulation', icon: 'ticket' },
  branching: { label: 'Jeu de choix', icon: 'ticket' },
  judgement: { label: 'Jugement', icon: 'sanctions' },
}

export const COURSE_KIND_REGISTRY = createRegistry(COURSE_KIND_MAP)

/**
 * Where a Legacy track stands
 * @type {Record<LegacyStatusName, AcademyOption>}
 */

const LEGACY_STATUS_MAP: Record<LegacyStatusName, AcademyOption> = {
  [LegacyStatuses.Running]: { label: 'En cours', accent: 'info' },
  [LegacyStatuses.Passed]: { label: 'Réussi', accent: 'success' },
  [LegacyStatuses.Failed]: { label: 'Sans succès', accent: 'danger' },
  [LegacyStatuses.Cancelled]: { label: 'Annulé', accent: 'neutral' },
}

export const LEGACY_STATUS_REGISTRY = createRegistry(LEGACY_STATUS_MAP)

/**
 * Outcome of a live for a junior as it reads on screen
 * @typedef {Object} PresenceOutcomeOption
 * @property {string} label - Display label
 * @property {Tone} tone - Colour
 * @property {IconName} icon - Glyph drawn beside it
 */

interface PresenceOutcomeOption {
  label: string
  tone: Tone
  icon: IconName
}

const PRESENCE_OUTCOME_MAP: Record<PresenceOutcomeName, PresenceOutcomeOption> = {
  [PresenceOutcomes.Present]: { label: 'Présent', tone: 'success', icon: 'check' },
  [PresenceOutcomes.Absent]: { label: 'Absent', tone: 'danger', icon: 'cross' },
  [PresenceOutcomes.Silent]: { label: 'Sans réponse', tone: 'neutral', icon: 'clock' },
  [PresenceOutcomes.Excused]: { label: 'Absence déclarée', tone: 'info', icon: 'absences' },
}

export const PRESENCE_OUTCOME_REGISTRY = createRegistry(PRESENCE_OUTCOME_MAP)
