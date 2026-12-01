import {
  AcademyPeriods,
  AcademySessionStatuses,
  AcademyJuniorStatuses,
  AcademyStages,
  StepOwners,
  NoteKinds,
  ObjectiveStatuses,
  ReviewAdvices,
  ReviewStatuses,
} from '@/utils/constants/training/academy'
import { TrainingStatuses, TrainingBlockKinds } from '@/utils/constants/training/courses'
import { LegacyStatuses } from '@/utils/constants/training/legacy'

/**
 * Hierarchy levels
 * @type {Record<string, string>}
 */

export const MemberRoles = {
  Admin: 'ADMIN',
  Employe: 'EMPLOYE',
  Responsable: 'RESPONSABLE',
  Moderateur: 'MODERATEUR',
  Junior: 'JUNIOR',
} as const

export type MemberRoleName = (typeof MemberRoles)[keyof typeof MemberRoles]

/**
 * Roles holding every right
 * @type {MemberRoleName[]}
 */

export const ADMIN_ROLES: MemberRoleName[] = [MemberRoles.Admin]

/**
 * Roles reaching every creator, the new ones included
 * @type {MemberRoleName[]}
 */

export const GLOBAL_ROLES: MemberRoleName[] = [MemberRoles.Admin, MemberRoles.Employe]

/**
 * Roles above the moderators
 * @type {MemberRoleName[]}
 */

export const LEADERSHIP_ROLES: MemberRoleName[] = [...GLOBAL_ROLES, MemberRoles.Responsable]

/**
 * Access console categories
 * @type {Record<string, string>}
 */

export const AccessCategories = {
  Leader: 'LEADER',
  Employe: 'EMPLOYE',
  Administration: 'ADMINISTRATION',
  Responsabilite: 'RESPONSABILITE',
  Moderation: 'MODERATION',
  Junior: 'JUNIOR',
  JuniorResponsable: 'JUNIOR_RESPONSABLE',
} as const

export type AccessCategoryName = (typeof AccessCategories)[keyof typeof AccessCategories]

/**
 * Membership lifecycle
 * @type {Record<string, string>}
 */

export const MemberStatuses = {
  Pending: 'PENDING',
  Academy: 'ACADEMY',
  Active: 'ACTIVE',
  Paused: 'PAUSED',
  Left: 'LEFT',
  Dismissed: 'DISMISSED',
  Resigned: 'RESIGNED',
} as const

export type MemberStatusName = (typeof MemberStatuses)[keyof typeof MemberStatuses]

/**
 * Statuses of a member who is gone
 * @type {MemberStatusName[]}
 */

export const GONE_MEMBER_STATUSES: MemberStatusName[] = [
  MemberStatuses.Left,
  MemberStatuses.Dismissed,
  MemberStatuses.Resigned,
]

/**
 * Why a member left during their PIM
 * @type {Record<string, string>}
 */

export const DepartureKinds = {
  Dismissal: 'DISMISSAL',
  Resignation: 'RESIGNATION',
} as const

export type DepartureKindName = (typeof DepartureKinds)[keyof typeof DepartureKinds]

export type AcademyPeriodName = (typeof AcademyPeriods)[keyof typeof AcademyPeriods]

export type AcademySessionStatusName =
  (typeof AcademySessionStatuses)[keyof typeof AcademySessionStatuses]

export type AcademyJuniorStatusName =
  (typeof AcademyJuniorStatuses)[keyof typeof AcademyJuniorStatuses]

export type AcademyStageName = (typeof AcademyStages)[keyof typeof AcademyStages]

export type StepOwnerName = (typeof StepOwners)[keyof typeof StepOwners]

export type NoteKindName = (typeof NoteKinds)[keyof typeof NoteKinds]

export type ObjectiveStatusName = (typeof ObjectiveStatuses)[keyof typeof ObjectiveStatuses]

export type TrainingStatusName = (typeof TrainingStatuses)[keyof typeof TrainingStatuses]

export type TrainingBlockKindName = (typeof TrainingBlockKinds)[keyof typeof TrainingBlockKinds]

export type ReviewAdviceName = (typeof ReviewAdvices)[keyof typeof ReviewAdvices]

export type ReviewStatusName = (typeof ReviewStatuses)[keyof typeof ReviewStatuses]

export type LegacyStatusName = (typeof LegacyStatuses)[keyof typeof LegacyStatuses]
