import { PermissionGroups } from '@/utils/constants/access/permissions/groups'
import type { PermissionMeta } from '@/utils/constants/access/permissions/groups'

// Academy permission keys
export const ACADEMY_PERMISSIONS = {
  AcademyRead: 'academy:read',
  AcademyManage: 'academy:manage',
  AcademyReviewRead: 'academy:review:read',
  AcademyReviewWrite: 'academy:review:write',
  AcademySkillWrite: 'academy:skill:write',
  AcademyNoteRead: 'academy:note:read',
  AcademyNoteWrite: 'academy:note:write',
  AcademyObjectiveWrite: 'academy:objective:write',
  AcademyReviewValidate: 'academy:review:validate',
  AcademySelfRead: 'academy:self:read',
  AcademyTrainingComplete: 'academy:training:complete',
} as const

// Academy permission catalogue, root first
export const ACADEMY_PERMISSION_LIST: PermissionMeta[] = [
  {
    name: ACADEMY_PERMISSIONS.AcademyRead,
    group: PermissionGroups.Academy,
    displayName: 'Voir la Marsha Academy',
    description: 'Suivre les juniors et leurs formations.',
    important: false,
  },
  {
    name: ACADEMY_PERMISSIONS.AcademyManage,
    group: PermissionGroups.Academy,
    displayName: 'Piloter la Marsha Academy',
    description: 'Ouvrir une session, y placer des juniors et les valider.',
    important: true,
    parent: ACADEMY_PERMISSIONS.AcademyRead,
  },
  {
    name: ACADEMY_PERMISSIONS.AcademyReviewRead,
    group: PermissionGroups.Academy,
    displayName: 'Lire les bilans vocaux',
    description: 'Ouvrir les traces écrites des bilans tenus avec un junior.',
    important: true,
    parent: ACADEMY_PERMISSIONS.AcademyRead,
  },
  {
    name: ACADEMY_PERMISSIONS.AcademyReviewWrite,
    group: PermissionGroups.Academy,
    displayName: 'Tenir un bilan vocal',
    description: 'Écrire la trace d’un bilan et fixer les objectifs suivants.',
    important: true,
    parent: ACADEMY_PERMISSIONS.AcademyRead,
  },
  {
    name: ACADEMY_PERMISSIONS.AcademySkillWrite,
    group: PermissionGroups.Academy,
    displayName: 'Noter les compétences',
    description: 'Faire évoluer le pourcentage de maîtrise d’une compétence.',
    important: false,
    parent: ACADEMY_PERMISSIONS.AcademyRead,
  },
  {
    name: ACADEMY_PERMISSIONS.AcademyNoteRead,
    group: PermissionGroups.Academy,
    displayName: 'Lire les notes de FSI',
    description: 'Ouvrir les remarques posées sur le suivi d’un junior.',
    important: true,
    parent: ACADEMY_PERMISSIONS.AcademyRead,
  },
  {
    name: ACADEMY_PERMISSIONS.AcademyNoteWrite,
    group: PermissionGroups.Academy,
    displayName: 'Écrire une note de FSI',
    description: 'Poser ou retirer une remarque sur le suivi d’un junior.',
    important: true,
    parent: ACADEMY_PERMISSIONS.AcademyRead,
  },
  {
    name: ACADEMY_PERMISSIONS.AcademyObjectiveWrite,
    group: PermissionGroups.Academy,
    displayName: 'Fixer les objectifs',
    description: 'Créer, modifier et réordonner les objectifs personnels.',
    important: false,
    parent: ACADEMY_PERMISSIONS.AcademyRead,
  },
  {
    name: ACADEMY_PERMISSIONS.AcademyReviewValidate,
    group: PermissionGroups.Academy,
    displayName: 'Décider d’un bilan',
    description: 'Valider ou refuser un bilan soumis, ce qui fait avancer la FSI.',
    important: true,
    parent: ACADEMY_PERMISSIONS.AcademyRead,
  },
  {
    name: ACADEMY_PERMISSIONS.AcademySelfRead,
    group: PermissionGroups.Academy,
    displayName: 'Voir sa propre FSI',
    description: 'Ouvrir sa propre fiche de suivi individuel.',
    important: false,
  },
  {
    name: ACADEMY_PERMISSIONS.AcademyTrainingComplete,
    group: PermissionGroups.Academy,
    displayName: 'Suivre ses formations',
    description: 'Démarrer, reprendre et terminer ses propres formations.',
    important: false,
  },
]
