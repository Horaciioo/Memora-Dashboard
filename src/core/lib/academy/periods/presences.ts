import type { PresenceTally } from '@/types/training/parkour'
import { AttendanceStatuses, PresenceOutcomes } from '@/utils/constants/organisation/meetings'
import type {
  AttendanceStatusName,
  PresenceOutcomeName,
} from '@/utils/constants/organisation/workflow'

/**
 * Known junior state on live
 * @typedef {Object} PresenceSignal
 * @property {AttendanceStatusName | null} attendance - Roll-call answer
 * @property {boolean} moderated - Moderation time or a gesture
 * @property {boolean} onLeave - A declared absence covers the live
 */

export interface PresenceSignal {
  attendance: AttendanceStatusName | null
  moderated: boolean
  onLeave: boolean
}

/**
 * Settle live for junior by gesture
 * @param {PresenceSignal} signal - What is known
 * @return {PresenceOutcomeName} - Outcome
 */

export const presenceOutcome = (signal: PresenceSignal): PresenceOutcomeName => {
  if (signal.moderated || signal.attendance === AttendanceStatuses.Present) {
    return PresenceOutcomes.Present
  }
  if (signal.onLeave) return PresenceOutcomes.Excused
  if (signal.attendance === AttendanceStatuses.Absent) return PresenceOutcomes.Absent

  return PresenceOutcomes.Silent
}

/**
 * Count junior words on period lives
 * @param {string} juniorId - Junior seat
 * @param {PresenceOutcomeName[]} outcomes - One per live of the period
 * @return {PresenceTally} - Present
 */

export const tallyPresences = (
  juniorId: string,
  outcomes: PresenceOutcomeName[]
): PresenceTally => {
  const count = (outcome: PresenceOutcomeName) => outcomes.filter((item) => item === outcome).length

  return {
    juniorId,
    present: count(PresenceOutcomes.Present),
    absent: count(PresenceOutcomes.Absent),
    silent: count(PresenceOutcomes.Silent),
    excused: count(PresenceOutcomes.Excused),
  }
}
