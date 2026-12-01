/**
 * Meeting seat kinds
 * @type {Record<string, string>}
 */

export const AttendeeKinds = {
  Lead: 'LEAD',
  Assistant: 'ASSISTANT',
  Participant: 'PARTICIPANT',
} as const

/**
 * Meeting audiences
 * @type {Record<string, string>}
 */

export const MeetingAudiences = {
  Everyone: 'EVERYONE',
  Administration: 'ADMINISTRATION',
  Discord: 'DISCORD',
  Twitch: 'TWITCH',
  Custom: 'CUSTOM',
  Team: 'TEAM',
} as const

/**
 * Where a member stands on a roll-call
 * @type {Record<string, string>}
 */

export const AttendanceStatuses = {
  Pending: 'PENDING',
  Present: 'PRESENT',
  Absent: 'ABSENT',
} as const

/**
 * What a live comes to for a member once gestures and leave are read
 * @type {Record<string, string>}
 */

export const PresenceOutcomes = {
  Present: 'PRESENT',
  Absent: 'ABSENT',
  Silent: 'SILENT',
  Excused: 'EXCUSED',
} as const
