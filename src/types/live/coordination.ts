import type { CoordinationStatusName } from '@/utils/constants/live/lives'
import type { LivePerson } from '@/types/live/lives'

/**
 * One member asked to coordinate a live
 * @typedef {Object} LiveCoordinatorSeat
 * @property {LivePerson} person - Member asked
 * @property {CoordinationStatusName} status - Answer
 * @property {string | null} startsAt - Agreed window start
 * @property {string | null} endsAt - Agreed window end
 */

export interface LiveCoordinatorSeat {
  person: LivePerson
  status: CoordinationStatusName
  startsAt: string | null
  endsAt: string | null
}

/**
 * Stretch of a live nobody coordinates
 * @typedef {Object} LiveGap
 * @property {string} from - Gap start
 * @property {string} to - Gap end
 */

export interface LiveGap {
  from: string
  to: string
}

/**
 * Request waiting on the member's answer
 * @typedef {Object} CoordinationRequest
 * @property {string} liveId - Live
 * @property {string} title - Live title
 * @property {string} creator - Creator name
 * @property {string} startsAt - Live start
 * @property {string | null} endsAt - Live end, none when not planned
 * @property {string | null} banner - Creator backdrop
 * @property {string | null} avatar - Creator portrait
 * @property {string | null} askedBy - Responsable who asked
 */

export interface CoordinationRequest {
  liveId: string
  title: string
  creator: string
  startsAt: string
  endsAt: string | null
  banner: string | null
  avatar: string | null
  askedBy: string | null
}
