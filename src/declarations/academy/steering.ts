import type { SteerKey } from '@/core/lib/academy/journey/steering'
import { PARKOUR_COPY } from '@/declarations/academy/parkour'

/**
 * Steering & admin copy
 * @type {Record<string, string | ((count: number) => string)>}
 */

export const STEERING_COPY = {
  tab: 'Admin',
  placed: 'Timeline mise à jour',
  placeHere: 'Placer ici',
  dropHere: 'Déposer ici',
  dragHint: 'Glisse un Junior sur une étape pour le déplacer dans sa timeline.',
  placeNotRunning: 'La PIM n’est pas lancée.',
  placeNotStarted: 'Ce Junior n’a pas encore commencé la PIM.',
  placeNotActive: 'Ce Junior a quitté la PIM.',
  placeNotAllowed: 'Cette étape ne se choisit pas à la main.',
  notRunning: 'La PIM n’est pas lancée.',
  confirm: 'Confirmer',
  sectionState: 'État de la promotion',
  sectionParkour: 'Parcours',
  sectionFollow: 'Suivi',
  sessionId: 'ID de la session',
  moves: (count: number) => `${count} ${count > 1 ? 'Juniors passent' : 'Junior passe'}`,
  waits: (count: number) =>
    `${count} ${count > 1 ? 'Juniors restent' : 'Junior reste'} en attente de la période précédente`,
  nobody: 'Aucun Junior concerné pour le moment.',
  moved: (count: number) => `${count} ${count > 1 ? 'Juniors déplacés' : 'Junior déplacé'}`,
  reminded: (count: number) => `${count} ${count > 1 ? 'rappels envoyés' : 'rappel envoyé'}`,
  recounted: 'Lives recomptés',
  alreadyOpen: 'La Période 2 est déjà ouverte.',
  toRemind: (count: number) => `${count} ${count > 1 ? 'bilans en retard' : 'bilan en retard'}`,
  toRecount: (count: number) => `${count} ${count > 1 ? 'Juniors suivis' : 'Junior suivi'}`,
  noReminder: 'Aucun bilan en retard.',
  summaryPlaced: 'Timeline d’un Junior déplacée',
  summarySecondPeriod: 'Période 2 forcée pour la promotion',
  summaryReviewOne: 'Tous les Juniors passés en bilan de 1ère phase',
  summaryReviewTwo: 'Tous les Juniors passés en bilan de 2e phase',
  summaryRemind: 'Référents relancés',
  summaryRecount: 'Lives recomptés',
} as const

/**
 * One admin card
 * @typedef {Object} SteeringCard
 */

export interface SteeringCard {
  key: SteerKey
  title: string
  note: string
  button: string
  confirm: string
  // Line counting who it concerns
  tally: (count: number) => string
  // Toast once done
  done: (count: number) => string
}

/**
 * Gesture cards in display order
 * @type {SteeringCard[]}
 */

export const STEERING_CARDS: SteeringCard[] = [
  {
    key: 'secondPeriod',
    title: 'Passage forcé à la Période 2',
    note: 'Sans attendre les passages restants',
    button: 'Forcer la Période 2',
    confirm: 'La Période 2 s’ouvre pour tous ceux dont le passage est accordé.',
    tally: STEERING_COPY.moves,
    done: () => PARKOUR_COPY.secondPeriodOpened,
  },
  {
    key: 'reviewOne',
    title: 'Bilans de Période 1 pour tous',
    note: 'Chaque Référent est prévenu',
    button: 'Lancer les bilans de Période 1',
    confirm: 'Tous les Juniors de la Période 1 passent en bilan.',
    tally: STEERING_COPY.moves,
    done: STEERING_COPY.moved,
  },
  {
    key: 'reviewTwo',
    title: 'Bilans de Période 2 pour tous',
    note: 'Après validation de la Période 1',
    button: 'Lancer les bilans de Période 2',
    confirm: 'Tous les Juniors de la Période 2 passent en bilan.',
    tally: STEERING_COPY.moves,
    done: STEERING_COPY.moved,
  },
  {
    key: 'remind',
    title: 'Relancer les Référents',
    note: 'Pour les bilans à déposer',
    button: 'Relancer',
    confirm: 'Chaque Référent concerné reçoit un rappel.',
    tally: STEERING_COPY.toRemind,
    done: (count) => (count > 0 ? STEERING_COPY.reminded(count) : STEERING_COPY.noReminder),
  },
  {
    key: 'recount',
    title: 'Recompter les lives',
    note: 'Si un compte est resté en arrière',
    button: 'Recompter',
    confirm: 'Les Juniors ayant atteint leur seuil passent en bilan.',
    tally: STEERING_COPY.toRecount,
    done: () => STEERING_COPY.recounted,
  },
]

/**
 * Cards of each section
 * @type {{ title: string, keys: SteerKey[] }[]}
 */

export const STEERING_SECTIONS: { title: string; keys: SteerKey[] }[] = [
  { title: STEERING_COPY.sectionParkour, keys: ['secondPeriod', 'reviewOne', 'reviewTwo'] },
  { title: STEERING_COPY.sectionFollow, keys: ['remind', 'recount'] },
]

/**
 * Promotion state lines
 * @type {Record<string, readonly [string, string, string]>}
 */

export const STEERING_STATE_COPY = {
  running: ['La PIM est ', 'lancée', '.'],
  stopped: ['La PIM n’est ', 'pas lancée', '.'],
} as const
