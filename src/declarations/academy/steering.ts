import type { SteerKey } from '@/core/lib/academy/journey/steering'
import { PARKOUR_COPY } from '@/declarations/academy/parkour'
import type { IconName } from '@/declarations/ui/glyphs/icons'

/**
 * Steering & admin copy
 * @type {Record<string, string | ((count: number) => string)>}
 */

export const STEERING_COPY = {
  tab: 'Admin',
  title: 'Piloter la promotion',
  lead: 'Ces gestes agissent sur toute la promotion. Les Juniors destitués, démissionnaires ou officialisés ne bougent jamais.',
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
  icon: IconName
  title: string
  lead: string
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
    icon: 'climb',
    title: 'Passage forcé à la Période 2',
    lead: 'Ouvre la Période 2 pour la promotion sans attendre les autres. Seuls les Juniors dont le passage est accordé avancent.',
    button: 'Forcer la Période 2',
    confirm: 'La Période 2 s’ouvre pour tous ceux dont le passage est accordé.',
    tally: STEERING_COPY.moves,
    done: () => PARKOUR_COPY.secondPeriodOpened,
  },
  {
    key: 'reviewOne',
    icon: 'sheet',
    title: 'Bilans de Période 1 pour tous',
    lead: 'Met chaque Junior de la Période 1 en attente de son bilan et prévient son Référent.',
    button: 'Lancer les bilans de Période 1',
    confirm: 'Tous les Juniors de la Période 1 passent en bilan.',
    tally: STEERING_COPY.moves,
    done: STEERING_COPY.moved,
  },
  {
    key: 'reviewTwo',
    icon: 'sheet',
    title: 'Bilans de Période 2 pour tous',
    lead: 'Met chaque Junior de la Période 2 en attente de son bilan. La Période 1 doit déjà être validée.',
    button: 'Lancer les bilans de Période 2',
    confirm: 'Tous les Juniors de la Période 2 passent en bilan.',
    tally: STEERING_COPY.moves,
    done: STEERING_COPY.moved,
  },
  {
    key: 'remind',
    icon: 'bell',
    title: 'Relancer les Référents',
    lead: 'Rappelle à chaque Référent les bilans qu’il doit encore déposer.',
    button: 'Relancer',
    confirm: 'Chaque Référent concerné reçoit un rappel.',
    tally: STEERING_COPY.toRemind,
    done: (count) => (count > 0 ? STEERING_COPY.reminded(count) : STEERING_COPY.noReminder),
  },
  {
    key: 'recount',
    icon: 'refresh',
    title: 'Recompter les lives',
    lead: 'Recalcule la période de chaque Junior à partir de ses lives, si un compte semble resté en arrière.',
    button: 'Recompter',
    confirm: 'Les Juniors ayant atteint leur seuil passent en bilan.',
    tally: STEERING_COPY.toRecount,
    done: () => STEERING_COPY.recounted,
  },
]
