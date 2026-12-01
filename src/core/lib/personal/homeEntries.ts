import type { PendingRollCall } from '@/core/services/calendar/attendance'
import type { CoordinationRequest } from '@/types/live/coordination'
import type { MemberAbsence } from '@/types/people/members'
import type { HomeEntry, HomeTask } from '@/types/people/personal'
import { AbsenceStatuses } from '@/utils/constants/organisation/absences'
import {
  absenceDurationText,
  absenceReasonText,
  absenceSpan,
} from '@/utils/format/domains/absences'

/**
 * Everything waiting on the member
 * @typedef {Object} HomeWaiting
 * @property {MemberAbsence[]} absences - Requests waiting on the viewer
 * @property {HomeTask[]} tasks - Tasks computed server-side
 * @property {PendingRollCall[]} rollCalls - Roll-calls waiting on an answer
 * @property {CoordinationRequest[]} coordination - Requests to coordinate a live
 */

export interface HomeWaiting {
  absences: MemberAbsence[]
  tasks: HomeTask[]
  rollCalls: PendingRollCall[]
  coordination: CoordinationRequest[]
}

const absenceEntry = (absence: MemberAbsence): HomeEntry => {
  const span = absenceSpan(absence.startDate, absence.endDate)

  return {
    key: `absence:${absence.id}`,
    group: 'absence',
    href: null,
    talk: {
      kind: 'absence',
      id: absence.id,
      name: absence.memberName,
      span: `${span.days} ${span.month}, ${absenceDurationText(absence)}`,
      reason: absenceReasonText(absence),
    },
  }
}

const callEntry = (call: PendingRollCall): HomeEntry => ({
  key: `call:${call.eventId}`,
  group: 'call',
  href: null,
  talk: {
    kind: 'call',
    id: call.eventId,
    title: call.title,
    startsAt: call.startsAt,
    endsAt: call.endsAt,
    asksHours: call.asksHours,
  },
})

const coordinationEntry = (request: CoordinationRequest): HomeEntry => ({
  key: `coordination:${request.liveId}`,
  group: 'coordination',
  href: null,
  talk: {
    kind: 'coordination',
    id: request.liveId,
    creator: request.creator,
    title: request.title,
    startsAt: request.startsAt,
    endsAt: request.endsAt,
  },
})

// An announcement is done in the talk, every other task leads to its page
const taskEntry = (task: HomeTask): HomeEntry => ({
  key: task.key,
  group: task.kind,
  href: task.announcement ? null : task.href,
  talk: task.announcement
    ? {
        kind: 'departure',
        id: task.announcement.id,
        name: task.announcement.name,
        body: task.announcement.body,
        mergeable: task.announcement.mergeable,
      }
    : {
        kind: 'task',
        title: task.title,
        context: task.context,
        description: task.description,
        guide: task.guide,
        href: task.href,
        destination: task.destinationLabel,
        dueAt: task.dueAt,
      },
})

/**
 * The home queue, requests first since a teammate waits on them
 * @param {HomeWaiting} waiting - Everything waiting on the member
 * @return {HomeEntry[]} - One entry per thing to settle
 */

export const homeEntries = ({
  absences,
  tasks,
  rollCalls,
  coordination,
}: HomeWaiting): HomeEntry[] => [
  ...coordination.map(coordinationEntry),
  ...absences.filter(({ status }) => status === AbsenceStatuses.Pending).map(absenceEntry),
  ...rollCalls.map(callEntry),
  ...tasks.map(taskEntry),
]
