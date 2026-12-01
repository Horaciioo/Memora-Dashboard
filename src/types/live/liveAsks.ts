import type { AttendancePerson } from '@/types/organisation/calendar'

/**
 * Live that asks a member whether they are there
 * @typedef {Object} LiveAsk
 * @property {string} eventId - Roll-call event
 * @property {string} liveId - Live, empty for an event that is not one
 * @property {string} title - Live or event title
 * @property {string} creator - Creator of the live, empty for an event
 * @property {string} startsAt - ISO start
 * @property {string | null} endsAt - ISO end
 */

export interface LiveAsk {
  eventId: string
  liveId: string
  title: string
  creator: string
  startsAt: string
  endsAt: string | null
}

/**
 * Who answered what on one live
 * @typedef {Object} LiveGroups
 * @property {string} title - Live title
 * @property {AttendancePerson[]} present - Said they come
 * @property {AttendancePerson[]} absent - Said they do not
 * @property {AttendancePerson[]} pending - Not answered
 * @property {AttendancePerson[]} onLeave - Under declared leave
 */

export interface LiveGroups {
  title: string
  present: AttendancePerson[]
  absent: AttendancePerson[]
  pending: AttendancePerson[]
  onLeave: AttendancePerson[]
}

/**
 * What the live bubble reads
 * @typedef {Object} LiveAsksPayload
 * @property {LiveAsk[]} asks - Lives waiting on the member
 */

export interface LiveAsksPayload {
  asks: LiveAsk[]
}
