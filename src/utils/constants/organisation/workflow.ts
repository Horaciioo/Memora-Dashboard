import {
  AttendeeKinds,
  MeetingAudiences,
  AttendanceStatuses,
  PresenceOutcomes,
} from '@/utils/constants/organisation/meetings'
import {
  AbsenceStatuses,
  AbsenceKinds,
  AbsenceThemes,
} from '@/utils/constants/organisation/absences'
import { FunctionKinds } from '@/utils/constants/access/functions'
import { PermissionEffects } from '@/utils/constants/access/effects'
import {
  EventVisibilities,
  CalendarKinds,
  EventPurposes,
  CalendarSources,
  CalendarLayers,
} from '@/utils/constants/organisation/calendar'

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

export type AttendeeKindName = (typeof AttendeeKinds)[keyof typeof AttendeeKinds]

export type MeetingAudienceName = (typeof MeetingAudiences)[keyof typeof MeetingAudiences]

export type AbsenceStatusName = (typeof AbsenceStatuses)[keyof typeof AbsenceStatuses]

export type AbsenceKindName = (typeof AbsenceKinds)[keyof typeof AbsenceKinds]

export type AbsenceThemeName = (typeof AbsenceThemes)[keyof typeof AbsenceThemes]

export type AttendanceStatusName = (typeof AttendanceStatuses)[keyof typeof AttendanceStatuses]

export type PresenceOutcomeName = (typeof PresenceOutcomes)[keyof typeof PresenceOutcomes]

export type FunctionKindName = (typeof FunctionKinds)[keyof typeof FunctionKinds]

export type PermissionEffectName = (typeof PermissionEffects)[keyof typeof PermissionEffects]

export type EventVisibilityName = (typeof EventVisibilities)[keyof typeof EventVisibilities]

export type CalendarKindName = (typeof CalendarKinds)[keyof typeof CalendarKinds]

export type EventPurposeName = (typeof EventPurposes)[keyof typeof EventPurposes]

export type CalendarSourceName = (typeof CalendarSources)[keyof typeof CalendarSources]

export type CalendarLayerName = (typeof CalendarLayers)[keyof typeof CalendarLayers]
