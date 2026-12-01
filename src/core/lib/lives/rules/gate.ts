import { AttendanceStatuses } from '@/utils/constants/organisation/meetings'
import { HOUR_MS } from '@/utils/constants/time'

/**
 * Where member stands against hours
 * @typedef {'ask' | 'answered' | 'early'} GateState
 */

export type GateState = 'ask' | 'answered' | 'early'

/**
 * Whether hours still ask at gate
 * @param {Object} live - Viewer's answer on the live
 * @param {string | null} live.myAttendance - Own answer
 * @param {{ from: string, to: string } | null} live.myHours - Hours given
 * @param {Date} now - Moment of arrival
 * @return {GateState} - Ask
 */

export const gateState = (
  live: { myAttendance: string | null; myHours: { from: string; to: string } | null },
  now: Date
): GateState => {
  if (live.myAttendance !== AttendanceStatuses.Present || !live.myHours) return 'ask'
  if (+now < Date.parse(live.myHours.from)) return 'early'

  return +now <= Date.parse(live.myHours.to) ? 'answered' : 'ask'
}

/**
 * End proposed from a moment
 * @param {Date} from - Moment the hours start
 * @param {number} hoursAhead - Hours proposed
 * @return {Date} - Proposed end
 */

export const suggestedUntil = (from: Date, hoursAhead: number): Date =>
  new Date(Math.round((+from + hoursAhead * HOUR_MS) / HOUR_MS) * HOUR_MS)
