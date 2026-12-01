import { apiGet, apiPost } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { failure } from '@/core/lib/assistant/scenarios/failure'
import { ASSISTANT_SETTINGS } from '@/declarations/assistant/settings'
import { RECAP_TALK_COPY as COPY } from '@/declarations/assistant/scenarios/recapTalk'
import { SCENARIO_COPY } from '@/declarations/assistant/scenarios/shared'
import type { PendingRollCall } from '@/core/services/calendar/attendance'
import type { ScenarioMove, ScenarioStep } from '@/types/organisation/scenario'
import { AttendanceStatuses } from '@/utils/constants/organisation/meetings'
import { HOUR_MS } from '@/utils/constants/time'
import { fillTemplate } from '@/utils/format/text/strings'
import { instantToWall, wallToInstant } from '@/utils/format/time/zone'

// Answers of the question
const YES = 'yes'

// Forgotten ones as JSON
export const readMissed = async (): Promise<string> => {
  const { missed } = await apiGet<{ missed: PendingRollCall[] }>(API_ROUTES.liveAsksMissed)

  return JSON.stringify(missed)
}

// Forgotten one now asked
const current = (data: Record<string, string>): PendingRollCall | undefined =>
  (JSON.parse(data.missed || '[]') as PendingRollCall[])[Number(data.missedIndex || 0)]

// Next one or recap
const onward = (data: Record<string, string>, say: string[]): ScenarioMove => ({
  say,
  data: { missedIndex: String(Number(data.missedIndex || 0) + 1) },
  next: 'missedAsk',
})

/**
 * Asks about a forgotten roll-call
 * @return {Promise<ScenarioMove>} - Question or recap
 */

export const missedAsk: ScenarioStep = async ({ data }) => {
  const event = current(data)
  if (!event) return { say: [], next: 'overview' }

  return {
    say: [fillTemplate(COPY.missedForgot, { subject: event.title }), COPY.missedWere],
    ask: {
      kind: 'choices',
      choices: [
        { value: YES, label: SCENARIO_COPY.yes, tone: 'success' },
        { value: 'no', label: SCENARIO_COPY.no, tone: 'danger' },
      ],
    },
    next: 'missedAnswer',
  }
}

/**
 * Sends answer or asks hours
 * @return {Promise<ScenarioMove>} - Hours question or confirmation
 */

export const missedAnswer: ScenarioStep = async ({ data }, answer) => {
  const event = current(data)
  if (!event) return { say: [], next: 'overview' }

  if (answer?.value === YES && event.asksHours) {
    const end =
      event.endsAt ??
      new Date(
        +new Date(event.startsAt) + ASSISTANT_SETTINGS.liveDefaultHours * HOUR_MS
      ).toISOString()

    return {
      say: [COPY.missedUntil],
      ask: { kind: 'hours', from: instantToWall(event.startsAt), to: instantToWall(end) },
      next: 'missedHours',
    }
  }

  try {
    const isPresent = answer?.value === YES
    await apiPost(API_ROUTES.calendarEntryAttendance(event.eventId), {
      status: isPresent ? AttendanceStatuses.Present : AttendanceStatuses.Absent,
    })

    return onward(data, [isPresent ? COPY.missedSentYes : COPY.missedSentNo])
  } catch (error) {
    return {
      ...failure(error),
      data: { missedIndex: String(Number(data.missedIndex || 0) + 1) },
      next: 'missedAsk',
    }
  }
}

/**
 * Sends the picked hours
 * @return {Promise<ScenarioMove>} - Confirmation
 */

export const missedHours: ScenarioStep = async ({ data }, answer) => {
  const event = current(data)
  const [from, to] = (answer?.value ?? '').split('/')
  if (!event || !from || !to) return failure(new Error(SCENARIO_COPY.notUnderstood))

  try {
    await apiPost(API_ROUTES.calendarEntryAttendance(event.eventId), {
      status: AttendanceStatuses.Present,
      from: wallToInstant(from).toISOString(),
      to: wallToInstant(to).toISOString(),
    })

    return onward(data, [COPY.missedSentYes])
  } catch (error) {
    return {
      ...failure(error),
      data: { missedIndex: String(Number(data.missedIndex || 0) + 1) },
      next: 'missedAsk',
    }
  }
}
