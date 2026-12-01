import { apiPost } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { currentOf, onward, settled, type TalkOf } from '@/core/lib/assistant/scenarios/todo/shared'
import { failure } from '@/core/lib/assistant/scenarios/failure'
import { TODO_TALK_COPY as COPY } from '@/declarations/assistant/scenarios/todo'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'
import type { ScenarioContext, ScenarioMove, ScenarioStep } from '@/types/organisation/scenario'
import { AttendanceStatuses } from '@/utils/constants/organisation/workflow'
import type { AttendanceStatusName } from '@/utils/constants/organisation/workflow'
import { initialHours, hoursPayload } from '@/utils/format/time/hours'

// Sends the roll-call answer, hours included when given
const send = async (
  { data, refresh }: ScenarioContext,
  status: AttendanceStatusName,
  hours?: { from: string; to: string }
): Promise<ScenarioMove> => {
  const call = currentOf(data) as TalkOf<'call'>

  try {
    await apiPost(API_ROUTES.calendarEntryAttendance(call.id), { status, ...hours })
    refresh()

    return settled(data, [status === AttendanceStatuses.Present ? COPY.present : COPY.absent])
  } catch (error) {
    return onward(data, failure(error).say)
  }
}

/**
 * Yes or no to a roll-call, hours asked first when the event takes them
 * @return {Promise<ScenarioMove>} - Confirmation or the next question
 */

export const answerCall: ScenarioStep = async (context, answer) => {
  if (answer?.value !== 'yes') return send(context, AttendanceStatuses.Absent)

  const call = currentOf(context.data) as TalkOf<'call'>
  if (!call.asksHours) return send(context, AttendanceStatuses.Present)

  return {
    say: [COPY.callHoursAsk],
    ask: {
      kind: 'choices',
      choices: [
        { value: 'whole', label: COPY.callWhole },
        { value: 'precise', label: COPY.callPrecise },
      ],
    },
    next: 'callWindow',
  }
}

/**
 * The whole event, or the fields to give hours
 * @return {Promise<ScenarioMove>} - Confirmation or the fields
 */

export const callWindow: ScenarioStep = async (context, answer) => {
  if (answer?.value !== 'precise') return send(context, AttendanceStatuses.Present)

  const call = currentOf(context.data) as TalkOf<'call'>
  const hours = initialHours(null, call.startsAt, LIVE_SETTINGS.presenceSuggestHours)

  return {
    say: [COPY.hoursPick],
    ask: { kind: 'hours', from: hours.from, to: hours.to },
    next: 'callHours',
  }
}

/**
 * Sends the hours picked
 * @return {Promise<ScenarioMove>} - Confirmation
 */

export const callHours: ScenarioStep = async (context, answer) => {
  const [from = '', to = ''] = (answer?.value ?? '').split('/')

  return send(context, AttendanceStatuses.Present, hoursPayload({ from, to }))
}
