import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Recruitment permission keys
export const RECRUITMENT_PERMISSIONS = {
  RecruitmentRead: 'recruitment:read',
  RecruitmentManage: 'recruitment:manage',
  RecruitmentObserve: 'recruitment:observe',
  RecruitmentCandidateWrite: 'recruitment:candidate:write',
  RecruitmentInstructionWrite: 'recruitment:instruction:write',
  IntegrationManage: 'integration:manage',
} as const

// Recruitment permission catalogue, root first
export const RECRUITMENT_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: RECRUITMENT_PERMISSIONS.RecruitmentRead,
    group: PermissionGroups.Recruitment,
    displayName: 'Voir les recrutements',
    description: 'Ouvrir les sessions de recrutement, leurs candidats et leur questionnaire.',
    important: false,
  },
  {
    name: RECRUITMENT_PERMISSIONS.RecruitmentObserve,
    group: PermissionGroups.Recruitment,
    displayName: 'Suivre les recrutements',
    description:
      'Voir les sessions de recrutement en lecture seule, sans journal ni coordonnées, et se placer sur les entretiens.',
    important: false,
  },
  {
    name: RECRUITMENT_PERMISSIONS.RecruitmentManage,
    group: PermissionGroups.Recruitment,
    displayName: 'Gérer les recrutements',
    description: 'Ouvrir une session, tenir sa timeline et déplacer les candidats.',
    important: true,
    parent: RECRUITMENT_PERMISSIONS.RecruitmentRead,
  },
  {
    name: RECRUITMENT_PERMISSIONS.RecruitmentCandidateWrite,
    group: PermissionGroups.Recruitment,
    displayName: 'Traiter un candidat',
    description: 'Poser un entretien, écrire un bilan et commenter une candidature.',
    important: false,
    parent: RECRUITMENT_PERMISSIONS.RecruitmentRead,
  },
  {
    name: RECRUITMENT_PERMISSIONS.RecruitmentInstructionWrite,
    group: PermissionGroups.Recruitment,
    displayName: 'Écrire les consignes',
    description: 'Rédiger les consignes de recrutement d’une session.',
    important: true,
    parent: RECRUITMENT_PERMISSIONS.RecruitmentRead,
  },
  {
    name: RECRUITMENT_PERMISSIONS.IntegrationManage,
    group: PermissionGroups.Recruitment,
    displayName: 'Gérer les liens d’intégration',
    description: 'Émettre et révoquer les liens du formulaire d’intégration.',
    important: true,
    parent: RECRUITMENT_PERMISSIONS.RecruitmentRead,
  },
]
