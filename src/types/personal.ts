import type { CalendarFace } from '@/types/calendar'
import type { ReactNode } from 'react'
import type { IconName } from '@/declarations/ui/icons'

/**
 * Absent member read by the daily point
 * @typedef {Object} HomeAway
 * @property {string} accountId - Member identifier
 * @property {string} displayName - Member name
 * @property {string} until - ISO last day of the absence
 */

export interface HomeAway {
  accountId: string
  displayName: string
  until: string
}

/**
 * Birthday shown on the home page
 * @typedef {Object} HomeBirthday
 * @property {string} accountId - Member identifier
 * @property {string} displayName - Member name
 * @property {string | null} avatarUrl - Member portrait
 * @property {string} day - ISO day it falls on
 */

export interface HomeBirthday {
  accountId: string
  displayName: string
  avatarUrl: string | null
  day: string
}

/**
 * Entry the calendar plans next
 * @typedef {Object} HomePlanned
 * @property {string} id - Entry identifier
 * @property {string} title - Entry title
 * @property {CalendarFace | null} face - Portrait drawn before it
 * @property {string} startsAt - ISO start
 * @property {boolean} allDay - Takes the whole day
 * @property {boolean} isDone - Already over
 */

export interface HomePlanned {
  id: string
  title: string
  face: CalendarFace | null
  startsAt: string
  allDay: boolean
  isDone: boolean
}

/**
 * Where a home task comes from
 * @typedef {string} HomeTaskKind
 */

export type HomeTaskKind =
  | 'assignReferent'
  | 'launchPim'
  | 'training'
  | 'pimReview'
  | 'pimDecision'
  | 'secondPeriod'
  | 'candidateReview'
  | 'departure'
  | 'mention'
  | 'liveReport'
  | 'unbanRequest'
  | 'play'
  | 'task'

/**
 * One thing the member has to do
 * @typedef {Object} HomeTask
 * @property {string} key - Stable identifier
 * @property {HomeTaskKind} kind - Where it comes from
 * @property {string} title - What to do
 * @property {string} context - Who or what it concerns
 * @property {IconName} icon - Glyph
 * @property {string} href - Where it gets done
 * @property {string | null} description - What must happen
 * @property {string | null} guide - Detailed walkthrough
 * @property {string | null} destinationLabel - Name of the place it opens
 * @property {string | null} dueAt - ISO planned day
 * @property {{ id: string, name: string, body: string, mergeable: boolean } | null} [announcement] - Text to copy then mark published
 */

export interface HomeTask {
  key: string
  kind: HomeTaskKind
  title: string
  context: string
  icon: IconName
  href: string
  description: string | null
  guide: string | null
  destinationLabel: string | null
  dueAt: string | null
  announcement?: { id: string; name: string; body: string; mergeable: boolean } | null
}

/**
 * One line of the home queue
 * @typedef {Object} HomeEntry
 * @property {string} key - Stable identifier
 * @property {IconName | null} icon - Glyph when no emoji
 * @property {string | null} emoji - Emoji standing for the entry
 * @property {string} title - What is asked
 * @property {string | null} meta - Who or what it concerns
 * @property {string} group - Kind of task it belongs to
 * @property {string | null} note - Words the requester left
 * @property {string | null} due - Relative wording of its day
 * @property {HomeAction[]} actions - What the member can do
 * @property {ReactNode} [detail] - Extra reading in the stepper
 * @property {ReactNode} [heroTitle] - Line of the stepper card standing in for the title and the meta
 * @property {{ title: string, backdrop: string | null, avatar: string | null, name: string }} [hero] - Stepper card standing in for the title
 */

export interface HomeEntry {
  key: string
  icon: IconName | null
  emoji: string | null
  title: string
  meta: string | null
  group: string
  note: string | null
  due: string | null
  actions: HomeAction[]
  detail?: ReactNode
  heroTitle?: ReactNode
  hero?: { title: string; backdrop: string | null; avatar: string | null; name: string }
}

/**
 * Button of a home entry
 * @typedef {Object} HomeAction
 * @property {string} id - Stable identifier
 * @property {string} label - Button text
 * @property {'primary' | 'secondary' | 'danger'} variant - Visual weight
 * @property {'save' | 'cancel' | 'neutral'} [line] - Full footer line, green, red or grey
 * @property {string} [href] - Destination when it navigates
 * @property {() => void} [onSelect] - Handler when it acts in place
 */

export interface HomeAction {
  id: string
  label: string
  variant: 'primary' | 'secondary' | 'danger'
  // Drawn as a full line of the form drawer footer
  line?: 'save' | 'cancel' | 'neutral'
  href?: string
  onSelect?: () => void
}
