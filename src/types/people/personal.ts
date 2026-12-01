import type { CalendarFace } from '@/types/organisation/calendar'
import type { IconName } from '@/declarations/ui/glyphs/icons'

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
 * What Memora needs to talk about one waiting thing, as plain text
 * @type {{ kind: 'absence', id: string, name: string, span: string, reason: string | null } | { kind: 'call', id: string, title: string, startsAt: string, endsAt: string | null, asksHours: boolean } | { kind: 'coordination', id: string, creator: string, title: string, startsAt: string, endsAt: string | null } | { kind: 'departure', id: string, name: string, body: string, mergeable: boolean } | { kind: 'task', title: string, context: string, description: string | null, guide: string | null, href: string, destination: string | null, dueAt: string | null }}
 */

export type HomeTalk =
  | { kind: 'absence'; id: string; name: string; span: string; reason: string | null }
  | {
      kind: 'call'
      id: string
      title: string
      startsAt: string
      endsAt: string | null
      asksHours: boolean
    }
  | {
      kind: 'coordination'
      id: string
      creator: string
      title: string
      startsAt: string
      endsAt: string | null
    }
  | { kind: 'departure'; id: string; name: string; body: string; mergeable: boolean }
  | {
      kind: 'task'
      title: string
      context: string
      description: string | null
      guide: string | null
      href: string
      destination: string | null
      dueAt: string | null
    }

/**
 * One line of the home queue
 * @typedef {Object} HomeEntry
 * @property {string} key - Stable identifier
 * @property {string} group - Kind of task it belongs to
 * @property {string | null} href - Page that settles it alone, none when Memora handles it
 * @property {HomeTalk} talk - What Memora says about it
 */

export interface HomeEntry {
  key: string
  group: string
  href: string | null
  talk: HomeTalk
}
