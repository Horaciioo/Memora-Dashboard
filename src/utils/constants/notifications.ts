import { createEnumeration } from '@/core/lib/enumeration'

/**
 * Personal notification enumeration
 * @type {Enumeration<EnumerationSource>}
 */

export const NOTIFICATION_KINDS = createEnumeration({
  Mentioned: { id: 0, label: 'Mention' },
  TaskAssigned: { id: 1, label: 'Tâche confiée' },
  MeetingInvited: { id: 2, label: 'Réunion' },
  ProjectAssigned: { id: 3, label: 'Projet' },
  TeamAssigned: { id: 4, label: 'Équipe' },
  AbsenceReviewed: { id: 5, label: 'Absence traitée' },
  AccessChanged: { id: 6, label: 'Accès modifiés' },
  CommunicationPublished: { id: 7, label: 'Annonce' },
  SkillGraded: { id: 8, label: 'Compétence évaluée' },
  ReviewDecided: { id: 9, label: 'Bilan tranché' },
  StepValidated: { id: 10, label: 'Étape validée', deprecated: true },
  TrainingValidated: { id: 11, label: 'Formation validée' },
  CandidateAssigned: { id: 12, label: 'Candidature confiée' },
  RecruitmentAssigned: { id: 13, label: 'Recrutement confié' },
  AttendanceRequested: { id: 14, label: 'Appel de présence' },
  TrainingFinished: { id: 15, label: 'Formation terminée' },
  LegacyOpened: { id: 16, label: 'Parcours Legacy ouvert' },
  LegacyDecided: { id: 17, label: 'Parcours Legacy tranché' },
  AbsenceAcknowledged: { id: 18, label: 'Absence prise en compte' },
  LiveAnnounced: { id: 19, label: 'Live annoncé' },
  LiveStarted: { id: 20, label: 'Live lancé' },
  LiveCancelled: { id: 21, label: 'Live annulé' },
  LiveReportReady: { id: 22, label: 'Bilan de live prêt' },
  PimReviewDue: { id: 23, label: 'Bilan de PIM à faire' },
  PimReviewSubmitted: { id: 24, label: 'Bilan de PIM déposé' },
  PimLaunched: { id: 25, label: 'PIM lancée' },
  PimSecondPeriod: { id: 26, label: 'Période 2 lancée' },
  PimDeparture: { id: 27, label: 'Départ à annoncer' },
  LiveCoordinatorAsked: { id: 28, label: 'Coordination demandée' },
  LiveCoordinatorAccepted: { id: 29, label: 'Coordination acceptée' },
  LiveCoordinatorDeclined: { id: 30, label: 'Coordination refusée' },
  LiveCoordinatorGap: { id: 31, label: 'Coordinateur manquant' },
  MeetingRequested: { id: 32, label: 'Rendez-vous demandé' },
  HurdleShared: { id: 33, label: 'Difficulté confiée' },
  AnnualSlotTaken: { id: 34, label: 'Créneau de bilan annuel pris' },
  AnnualReviewReminder: { id: 35, label: 'Bilan annuel à programmer' },
  AnnualSlotCancelled: { id: 36, label: 'Créneau de bilan annuel annulé' },
  // Push sent from the settings
  PushTrial: { id: 37, label: 'Essai de notification' },
  CommentReplied: { id: 38, label: 'Réponse à un commentaire' },
  PimReferentAssigned: { id: 39, label: 'Junior attribué' },
  IdentityAlert: { id: 40, label: 'Identifiant à corriger' },
  PlayInvited: { id: 41, label: 'Invitation à jouer' },
  PlayGroupInvited: { id: 42, label: 'Invitation de groupe' },
  PlayFollowedStarted: { id: 43, label: 'Partie suivie lancée' },
  UnbanSubmitted: { id: 44, label: 'Demande de déban' },
  UnbanAssigned: { id: 45, label: 'Demande de déban confiée' },
  JuniorAbsent: { id: 46, label: 'Absence d’un Junior' },
  CreatorLive: { id: 47, label: 'Créateur en live' },
  ServiceStarting: { id: 48, label: 'Service de modération' },
  BirthdayToday: { id: 49, label: 'Anniversaire' },
  EventPosted: { id: 50, label: 'Évènement posé' },
  EventMoved: { id: 51, label: 'Évènement déplacé' },
  EventCancelled: { id: 52, label: 'Évènement annulé' },
})

/**
 * Kinds reaching members on leave
 * @type {NotificationKindName[]}
 */

export const LEAVE_PROOF_KINDS: NotificationKindName[] = [
  'AbsenceReviewed',
  'AbsenceAcknowledged',
  'AccessChanged',
  'IdentityAlert',
  'PushTrial',
]

export type NotificationKindName = keyof typeof NOTIFICATION_KINDS.ids
export type NotificationKindId = (typeof NOTIFICATION_KINDS.ids)[NotificationKindName]
