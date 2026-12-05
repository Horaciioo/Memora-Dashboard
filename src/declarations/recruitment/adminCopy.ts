import type { RecruitmentStatusName } from '@/utils/constants/organisation/recruitment'

/**
 * Admin tab copy
 * @type {Record<string, string>}
 */

export const RECRUITMENT_ADMIN_COPY = {
  sectionState: 'État de la session',
  sectionGestures: 'Gestes',
  close: 'Clôturer la session',
  closeNote: 'Lance la procédure académique',
  closed: 'La session est déjà clôturée',
  activateNote: 'Chaque candidat accepté reçoit son compte',
} as const

/**
 * Session state lines
 * @type {Record<RecruitmentStatusName, readonly [string, string, string]>}
 */

export const RECRUITMENT_STATE_COPY: Record<
  RecruitmentStatusName,
  readonly [string, string, string]
> = {
  DRAFT: ['La session est en ', 'brouillon', '.'],
  ANNOUNCED: ['La session est ', 'annoncée', '.'],
  INTERVIEWS: ['Les ', 'entretiens', ' sont en cours.'],
  CLOSED: ['La session est ', 'clôturée', '.'],
  ARCHIVED: ['La session est ', 'archivée', '.'],
}
