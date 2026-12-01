import { createRegistry } from '@/core/lib/registry'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import type { NotificationKindName } from '@/utils/constants/notifications'

/**
 * Family silenced on phone
 * @type {string}
 */

export type PushCategoryName =
  | 'mentions'
  | 'work'
  | 'meetings'
  | 'absences'
  | 'lives'
  | 'recruitment'
  | 'academy'
  | 'announcements'
  | 'play'
  | 'unban'
  | 'birthdays'

/**
 * One push family in settings
 * @typedef {Object} PushCategoryOption
 * @property {string} label - Family name
 * @property {string} description - What it carries
 * @property {IconName} icon - Glyph
 * @property {boolean} [urgent] - Wakes a sleeping phone
 */

export interface PushCategoryOption {
  label: string
  description: string
  icon: IconName
  urgent?: boolean
}

const PUSH_CATEGORY_MAP: Record<PushCategoryName, PushCategoryOption> = {
  mentions: {
    label: 'Mentions',
    description: 'Quand quelqu’un te cite avec @.',
    icon: 'discordLogo',
    urgent: true,
  },
  work: {
    label: 'Tâches et projets',
    description: 'Une tâche, un projet, une équipe ou une difficulté qu’on te confie.',
    icon: 'tasks',
  },
  meetings: {
    label: 'Réunions et rendez-vous',
    description:
      'Invitations, rendez-vous, bilans annuels et évènements posés, déplacés ou annulés.',
    icon: 'meetings',
  },
  absences: {
    label: 'Absences',
    description: 'Le traitement de tes absences.',
    icon: 'absences',
  },
  lives: {
    label: 'Lives',
    description: 'Appels de présence, lancements, coordination et bilans de live.',
    icon: 'stream',
    urgent: true,
  },
  recruitment: {
    label: 'Recrutement',
    description: 'Les candidatures et recrutements qu’on te confie.',
    icon: 'recruitment',
  },
  academy: {
    label: 'Formations et Academy',
    description: 'Formations, compétences, parcours Legacy et PIM.',
    icon: 'academy',
  },
  play: {
    label: 'Jeux',
    description: 'Invitations à jouer, groupes et parties que tu suis.',
    icon: 'play',
    urgent: true,
  },
  unban: {
    label: 'Déban.',
    description: 'Les demandes de déban Discord qui arrivent ou qu’on te confie.',
    icon: 'unlock',
  },
  birthdays: {
    label: 'Anniversaires',
    description: 'Chaque matin à 6 h. Coupée, rien n’arrive, même dans la cloche.',
    icon: 'birthday',
  },
  announcements: {
    label: 'Annonces et accès',
    description: 'Les communications publiées et les changements de tes accès.',
    icon: 'communications',
  },
}

export const PUSH_CATEGORY_REGISTRY = createRegistry<PushCategoryName, PushCategoryOption>(
  PUSH_CATEGORY_MAP
)

/**
 * Family of every notification kind
 * @type {Record<NotificationKindName, PushCategoryName>}
 */

export const PUSH_CATEGORY_OF_KIND: Record<NotificationKindName, PushCategoryName> = {
  Mentioned: 'mentions',
  CommentReplied: 'mentions',
  TaskAssigned: 'work',
  ProjectAssigned: 'work',
  TeamAssigned: 'work',
  HurdleShared: 'work',
  MeetingInvited: 'meetings',
  MeetingRequested: 'meetings',
  AnnualSlotTaken: 'meetings',
  AnnualReviewReminder: 'meetings',
  AnnualSlotCancelled: 'meetings',
  AbsenceReviewed: 'absences',
  AbsenceAcknowledged: 'absences',
  LiveAnnounced: 'lives',
  LiveStarted: 'lives',
  ServiceStarting: 'lives',
  EventPosted: 'meetings',
  EventMoved: 'meetings',
  EventCancelled: 'meetings',
  CreatorLive: 'lives',
  LiveCancelled: 'lives',
  LiveReportReady: 'lives',
  LiveCoordinatorAsked: 'lives',
  LiveCoordinatorAccepted: 'lives',
  LiveCoordinatorDeclined: 'lives',
  LiveCoordinatorGap: 'lives',
  CandidateAssigned: 'recruitment',
  RecruitmentAssigned: 'recruitment',
  SkillGraded: 'academy',
  ReviewDecided: 'academy',
  StepValidated: 'academy',
  TrainingValidated: 'academy',
  TrainingFinished: 'academy',
  AttendanceRequested: 'lives',
  LegacyOpened: 'academy',
  LegacyDecided: 'academy',
  PimReviewDue: 'academy',
  PimReferentAssigned: 'academy',
  JuniorAbsent: 'academy',
  IdentityAlert: 'recruitment',
  PimReviewSubmitted: 'academy',
  PimLaunched: 'academy',
  PimSecondPeriod: 'academy',
  PimDeparture: 'academy',
  AccessChanged: 'announcements',
  CommunicationPublished: 'announcements',
  PushTrial: 'announcements',
  PlayInvited: 'play',
  PlayGroupInvited: 'play',
  PlayFollowedStarted: 'play',
  UnbanSubmitted: 'unban',
  UnbanAssigned: 'unban',
  BirthdayToday: 'birthdays',
}
