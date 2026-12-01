import type { IconName } from '@/declarations/ui/glyphs/icons'
import type { HomeTaskKind } from '@/types/people/personal'

/**
 * Home task kind once gathered
 * @typedef {Object} TaskGroupOption
 * @property {string} one - Sentence for a single task
 * @property {string} other - Sentence for several
 * @property {string} title - Title of the talk walking them
 * @property {IconName} icon - Glyph
 */

export interface TaskGroupOption {
  one: string
  other: string
  title: string
  icon: IconName
}

/**
 * Task context fact separator
 * @type {string}
 */

export const CONTEXT_SEPARATOR = ', '

/**
 * Gathered task kinds
 * @type {Record<string, TaskGroupOption>}
 */

export const TASK_GROUPS: Record<string, TaskGroupOption> = {
  coordination: {
    one: 'On te propose de coordonner {n} live',
    other: 'On te propose de coordonner {n} lives',
    title: 'Coordination de lives',
    icon: 'coordinator',
  },
  absence: {
    one: 'Tu as {n} absence à voir',
    other: 'Tu as {n} absences à voir',
    title: 'Absences à voir',
    icon: 'absences',
  },
  call: {
    one: 'Tu dois répondre à {n} appel de présence',
    other: 'Tu dois répondre à {n} appels de présence',
    title: 'Appels de présence',
    icon: 'meetings',
  },
  pimStep: {
    one: 'Tu as {n} étape de PIM à valider',
    other: 'Tu as {n} étapes de PIM à valider',
    title: 'Étapes de PIM',
    icon: 'clock',
  },
  assignReferent: {
    one: 'Tu dois attribuer {n} Référent',
    other: 'Tu dois attribuer {n} Référents',
    title: 'Référents à attribuer',
    icon: 'tasks',
  },
  launchPim: {
    one: 'Tu peux lancer {n} PIM',
    other: 'Tu peux lancer {n} PIM',
    title: 'PIM à lancer',
    icon: 'tasks',
  },
  training: {
    one: 'Tu as {n} formation à suivre',
    other: 'Tu as {n} formations à suivre',
    title: 'Formations à suivre',
    icon: 'academy',
  },
  pimReview: {
    one: 'Tu as {n} bilan de PIM à faire',
    other: 'Tu as {n} bilans de PIM à faire',
    title: 'Bilans de PIM',
    icon: 'tasks',
  },
  pimDecision: {
    one: 'Tu as {n} bilan à trancher',
    other: 'Tu as {n} bilans à trancher',
    title: 'Bilans à trancher',
    icon: 'tasks',
  },
  secondPeriod: {
    one: 'Tu peux lancer {n} période 2',
    other: 'Tu peux lancer {n} périodes 2',
    title: 'Périodes 2 à lancer',
    icon: 'tasks',
  },
  candidateReview: {
    one: 'Tu as {n} bilan candidat à remplir',
    other: 'Tu as {n} bilans candidats à remplir',
    title: 'Bilans candidats',
    icon: 'note',
  },
  mention: {
    one: 'On t’a mentionné dans {n} commentaire',
    other: 'On t’a mentionné dans {n} commentaires',
    title: 'Mentions',
    icon: 'note',
  },
  liveReport: {
    one: 'Tu as {n} bilan de live à voir',
    other: 'Tu as {n} bilans de live à voir',
    title: 'Bilans de live',
    icon: 'modActions',
  },
  unbanRequest: {
    one: 'Tu as {n} demande de déban à traiter',
    other: 'Tu as {n} demandes de déban à traiter',
    title: 'Demandes de déban',
    icon: 'unlock',
  },
  task: {
    one: 'Tu as {n} tâche à faire',
    other: 'Tu as {n} tâches à faire',
    title: 'Tâches',
    icon: 'tasks',
  },
  departure: {
    one: 'Tu as {n} départ à annoncer',
    other: 'Tu as {n} départs à annoncer',
    title: 'Départs à annoncer',
    icon: 'tasks',
  },
}

/**
 * Home task kinds mirrored to tasks
 * @type {readonly HomeTaskKind[]}
 */

export const SYSTEM_TASK_KINDS: readonly HomeTaskKind[] = [
  'assignReferent',
  'launchPim',
  'pimDecision',
  'secondPeriod',
  'pimReview',
  'training',
  'candidateReview',
  'unbanRequest',
]

/**
 * Home task kinds on task board
 * @type {readonly HomeTaskKind[]}
 */

export const BOARD_TASK_KINDS: readonly HomeTaskKind[] = [...SYSTEM_TASK_KINDS, 'task']
