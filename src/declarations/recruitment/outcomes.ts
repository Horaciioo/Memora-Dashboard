import { RecruitmentOwners } from '@/utils/constants/organisation/recruitment'

/**
 * Last step closed by the form
 * @type {{ title: string, description: string, owner: RecruitmentOwnerName, required: boolean }}
 */

export const INTEGRATION_STEP = {
  title: 'Générer le lien',
  description: 'À la fin de la réunion d’information collective, le formulaire part aux validés.',
  owner: RecruitmentOwners.Responsable,
  required: true,
} as const

/**
 * Headings the issues are sorted under
 * @type {Record<string, string>}
 */

export const OUTCOME_GROUPS = {
  ongoing: 'En cours',
  final: 'Décision finale',
} as const
