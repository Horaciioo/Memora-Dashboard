import type { ParkourPhase } from '@/core/lib/academy/journey/parkour'
import type { LivePlatformName } from '@/utils/constants/live/lives'
import type {
  AbsenceStatusName,
  PresenceOutcomeName,
} from '@/utils/constants/organisation/workflow'
import type { MilestoneView } from '@/core/lib/academy/journey/parkourTimeline'

/**
 * One moment of a junior's journey
 * @typedef {MilestoneView} PimTimelineStep
 */

export type PimTimelineStep = MilestoneView

/**
 * Journey of one junior
 * @typedef {Object} PimTimeline
 * @property {string} juniorId - Junior identifier
 * @property {string} sessionId - Promotion identifier
 * @property {ParkourPhase} phase - Phase the junior stands in
 * @property {PimTimelineStep[]} steps - Moments in running order
 */

export interface PimTimeline {
  juniorId: string
  sessionId: string
  phase: ParkourPhase
  steps: PimTimelineStep[]
}

/**
 * Where a junior stands on PIM
 * @typedef {Object} ParkourView
 * @property {string} juniorId - Junior identifier
 * @property {string} sessionId - Promotion
 * @property {ParkourPhase} phase - Phase
 * @property {number} liveCount - Lives where they were present
 * @property {number | null} livesNeeded - Lives before the next check-in
 * @property {string | null} deadlineAt - Third period deadline
 * @property {string | null} integrationPath - Integration link
 * @property {boolean} canLaunchAnyway - Promotion launchable by hand
 * @property {boolean} canOpenSecondPeriod - Second period openable by hand
 */

export interface ParkourView {
  juniorId: string
  sessionId: string
  phase: ParkourPhase
  liveCount: number
  livesNeeded: number | null
  deadlineAt: string | null
  integrationPath: string | null
  canLaunchAnyway: boolean
  canOpenSecondPeriod: boolean
}

/**
 * One dated period of a promotion
 * @typedef {Object} PeriodView
 * @property {'periodOne' | 'periodTwo' | 'periodThree'} key - Which period
 * @property {string} startsAt - ISO first day
 * @property {string | null} reviewsFrom - ISO day of first check-in
 * @property {string | null} endsAt - ISO day of the last decision
 * @property {string | null} expectedEndsAt - ISO day it should end by
 */

export interface PeriodView {
  key: 'periodOne' | 'periodTwo' | 'periodThree'
  startsAt: string
  reviewsFrom: string | null
  endsAt: string | null
  expectedEndsAt: string | null
}

/**
 * One live of a junior's period
 * @typedef {Object} JuniorLiveView
 * @property {string} liveId - Live identifier
 * @property {string} title - Live title
 * @property {string} creator - Creator name
 * @property {LivePlatformName} platform - Platform
 * @property {string} startsAt - ISO start
 * @property {PresenceOutcomeName} outcome - Present
 * @property {string | null} availableFrom - ISO start of their hours
 * @property {string | null} availableTo - ISO end of their hours
 */

export interface JuniorLiveView {
  liveId: string
  title: string
  creator: string
  platform: LivePlatformName
  startsAt: string
  outcome: PresenceOutcomeName
  availableFrom: string | null
  availableTo: string | null
}

/**
 * Junior presences in period
 * @typedef {Object} PresenceTally
 * @property {string} juniorId - Junior seat
 * @property {number} present - Lives answered present
 * @property {number} absent - Lives answered absent
 * @property {number} silent - Lives never answered
 * @property {number} excused - Lives covered by a declared absence
 */

export interface PresenceTally {
  juniorId: string
  present: number
  absent: number
  silent: number
  excused: number
}

/**
 * One absence of a junior
 * @typedef {Object} JuniorAbsenceView
 * @property {string} id - Absence identifier
 * @property {string} startDate - ISO first day
 * @property {string} endDate - ISO last day
 * @property {number} dayCount - Days away
 * @property {AbsenceStatusName} status - Pending or approved
 */

export interface JuniorAbsenceView {
  id: string
  startDate: string
  endDate: string
  dayCount: number
  status: AbsenceStatusName
}

/**
 * Absence within a promotion
 * @typedef {Object} SessionAbsenceView
 * @property {string} juniorId - Junior seat
 */

export interface SessionAbsenceView extends JuniorAbsenceView {
  juniorId: string
}
