/**
 * Board scopes
 * @type {Record<string, string>}
 */

export const WorkflowScopes = {
  Project: 'PROJECT',
  Task: 'TASK',
  Meeting: 'MEETING',
} as const

export type WorkflowScopeName = (typeof WorkflowScopes)[keyof typeof WorkflowScopes]

/**
 * Lifecycle bucket of a workflow state
 * @type {Record<string, string>}
 */

export const WorkflowPhases = {
  Todo: 'TODO',
  Doing: 'DOING',
  Done: 'DONE',
} as const

export type WorkflowPhaseName = (typeof WorkflowPhases)[keyof typeof WorkflowPhases]

/**
 * Meeting seat kinds
 * @type {Record<string, string>}
 */

export const AttendeeKinds = {
  Lead: 'LEAD',
  Assistant: 'ASSISTANT',
  Participant: 'PARTICIPANT',
} as const

export type AttendeeKindName = (typeof AttendeeKinds)[keyof typeof AttendeeKinds]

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

export type MeetingAudienceName = (typeof MeetingAudiences)[keyof typeof MeetingAudiences]

/**
 * Absence review outcomes
 * @type {Record<string, string>}
 */

export const AbsenceStatuses = {
  Pending: 'PENDING',
  Approved: 'APPROVED',
  Refused: 'REFUSED',
  Cancelled: 'CANCELLED',
} as const

export type AbsenceStatusName = (typeof AbsenceStatuses)[keyof typeof AbsenceStatuses]

/**
 * How far a member steps back
 * @type {Record<string, string>}
 */

export const AbsenceKinds = {
  Partial: 'PARTIAL',
  Full: 'FULL',
} as const

export type AbsenceKindName = (typeof AbsenceKinds)[keyof typeof AbsenceKinds]

/**
 * Look an absence wears
 * @type {Record<string, string>}
 */

export const AbsenceThemes = {
  Christmas: 'CHRISTMAS',
  Classic: 'CLASSIC',
} as const

export type AbsenceThemeName = (typeof AbsenceThemes)[keyof typeof AbsenceThemes]

/**
 * Where a member stands on a roll-call
 * @type {Record<string, string>}
 */

export const AttendanceStatuses = {
  Pending: 'PENDING',
  Present: 'PRESENT',
  Absent: 'ABSENT',
} as const

export type AttendanceStatusName = (typeof AttendanceStatuses)[keyof typeof AttendanceStatuses]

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

export type PresenceOutcomeName = (typeof PresenceOutcomes)[keyof typeof PresenceOutcomes]

/**
 * Function holding kinds
 * @type {Record<string, string>}
 */

export const FunctionKinds = {
  Primary: 'PRIMARY',
  Secondary: 'SECONDARY',
} as const

export type FunctionKindName = (typeof FunctionKinds)[keyof typeof FunctionKinds]

/**
 * Permission override effects
 * @type {Record<string, string>}
 */

export const PermissionEffects = {
  Allow: 'ALLOW',
  Deny: 'DENY',
} as const

export type PermissionEffectName = (typeof PermissionEffects)[keyof typeof PermissionEffects]

/**
 * Who a calendar entry is shown to
 * @type {Record<string, string>}
 */

export const EventVisibilities = {
  Everyone: 'EVERYONE',
  Responsables: 'RESPONSABLES',
  Admins: 'ADMINS',
  Team: 'TEAM',
  Youtuber: 'YOUTUBER',
} as const

export type EventVisibilityName = (typeof EventVisibilities)[keyof typeof EventVisibilities]

/**
 * Shape a calendar entry takes on the grid
 * @type {Record<string, string>}
 */

export const CalendarKinds = {
  Zone: 'ZONE',
  Period: 'PERIOD',
  Event: 'EVENT',
} as const

export type CalendarKindName = (typeof CalendarKinds)[keyof typeof CalendarKinds]

/**
 * What an academy calendar template stands for
 * @type {Record<string, string>}
 */

export const EventPurposes = {
  ReferentInterview: 'REFERENT_INTERVIEW',
  PanelInterview: 'PANEL_INTERVIEW',
  ReviewOne: 'REVIEW_ONE',
  ReviewFinal: 'REVIEW_FINAL',
} as const

export type EventPurposeName = (typeof EventPurposes)[keyof typeof EventPurposes]

/**
 * Domain a calendar entry is read from
 * @type {Record<string, string>}
 */

export const CalendarSources = {
  Entry: 'ENTRY',
  Absence: 'ABSENCE',
  Meeting: 'MEETING',
  Birthday: 'BIRTHDAY',
  AcademySession: 'ACADEMY_SESSION',
  AcademyPeriod: 'ACADEMY_PERIOD',
  AcademyTrainings: 'ACADEMY_TRAININGS',
  AcademyReviews: 'ACADEMY_REVIEWS',
  Recruitment: 'RECRUITMENT',
  RecruitmentInterview: 'RECRUITMENT_INTERVIEW',
} as const

export type CalendarSourceName = (typeof CalendarSources)[keyof typeof CalendarSources]

/**
 * Calendars a viewer can switch on and off
 * @type {Record<string, string>}
 */

export const CalendarLayers = {
  Events: 'EVENTS',
  Lives: 'LIVES',
  Meetings: 'MEETINGS',
  Annual: 'ANNUAL',
  Absences: 'ABSENCES',
  Birthdays: 'BIRTHDAYS',
  Academy: 'ACADEMY',
  Recruitment: 'RECRUITMENT',
} as const

export type CalendarLayerName = (typeof CalendarLayers)[keyof typeof CalendarLayers]
