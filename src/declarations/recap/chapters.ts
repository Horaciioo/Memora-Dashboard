import { ROUTES } from '@/declarations/navigation'
import type { NotificationTargetName } from '@/declarations/notifications/targets'

/**
 * Place of Memora a recap chapter speaks about
 * @type {string}
 */

export type RecapChapterName =
  | 'tasks'
  | 'projects'
  | 'meetings'
  | 'events'
  | 'absences'
  | 'pages'
  | 'academy'
  | 'recruitment'
  | 'unban'
  | 'around'

/**
 * Part of a chapter, told under its own small title when the chapter holds several
 * @type {string}
 */

export type RecapSectionName = 'rollCalls' | 'lives' | 'calendar'

/**
 * Title of every section
 * @type {Record<RecapSectionName, string>}
 */

export const RECAP_SECTIONS: Record<RecapSectionName, string> = {
  rollCalls: 'Appels de présence',
  lives: 'Lives',
  calendar: 'Calendrier',
}

/**
 * Section each kind of record is told in, when its chapter has several
 * @type {Partial<Record<NotificationTargetName, RecapSectionName>>}
 */

export const SECTION_OF_TARGET: Partial<Record<NotificationTargetName, RecapSectionName>> = {
  live: 'lives',
  liveReport: 'lives',
  calendar: 'calendar',
}

/**
 * Title of every chapter
 * @type {Record<RecapChapterName, string>}
 */

export const RECAP_CHAPTERS: Record<RecapChapterName, string> = {
  tasks: 'Tes tâches',
  projects: 'Tes projets',
  meetings: 'Tes réunions',
  events: 'Tes événements',
  absences: 'Les absences',
  pages: 'Tes pages',
  academy: 'La formation',
  recruitment: 'Le recrutement',
  unban: 'Les débans',
  around: 'Autour de toi',
}

/**
 * Chapter each kind of record is told in
 * @type {Record<NotificationTargetName, RecapChapterName>}
 */

export const CHAPTER_OF_TARGET: Record<NotificationTargetName, RecapChapterName> = {
  task: 'tasks',
  home: 'tasks',
  project: 'projects',
  meeting: 'meetings',
  calendar: 'events',
  live: 'events',
  liveReport: 'events',
  absence: 'absences',
  page: 'pages',
  training: 'academy',
  legacy: 'academy',
  junior: 'academy',
  recruitment: 'recruitment',
  unbanRequest: 'unban',
  member: 'around',
  team: 'around',
  identity: 'around',
  playGame: 'around',
  playGroup: 'around',
  birthday: 'around',
}

/**
 * Page each chapter is told on
 * @type {Record<RecapChapterName, string>}
 */

export const RECAP_CHAPTER_PAGES: Record<RecapChapterName, string> = {
  tasks: ROUTES.tasks,
  projects: ROUTES.projects,
  meetings: ROUTES.meetings,
  events: ROUTES.lives,
  absences: ROUTES.absences,
  pages: ROUTES.pages,
  academy: ROUTES.academy,
  recruitment: ROUTES.recruitments,
  unban: ROUTES.unban,
  around: ROUTES.members,
}

/**
 * Title of the strip Memora shows while she takes the member to a chapter
 * @type {Record<RecapChapterName, string>}
 */

export const RECAP_CHAPTER_GO: Record<RecapChapterName, string> = {
  tasks: 'Côté tâches, voilà où on en est :',
  projects: 'Pour tes projets, il y a du nouveau :',
  meetings: 'Côté réunions :',
  events: 'Du côté de tes événements :',
  absences: 'Pour les absences :',
  pages: 'Ça a bougé sur tes pages :',
  academy: 'Côté formation :',
  recruitment: 'Du nouveau au recrutement :',
  unban: 'Pour les débans :',
  around: 'Et autour de toi :',
}

/**
 * Line shown while Memora gets a chapter ready
 * @type {Record<RecapChapterName, string>}
 */

export const RECAP_CHAPTER_PREPARING: Record<RecapChapterName, string> = {
  tasks: 'Je regarde tes tâches',
  projects: 'Je jette un œil à tes projets',
  meetings: 'Je regarde tes réunions',
  events: 'Je regarde tes événements',
  absences: 'Je regarde les absences',
  pages: 'Je feuillette tes pages',
  academy: 'Je regarde la formation',
  recruitment: 'Je regarde le recrutement',
  unban: 'Je regarde les débans',
  around: 'Je regarde ce qui se passe autour de toi',
}
