import { apiPost } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { currentOf, onward, settled, type TalkOf } from '@/core/lib/assistant/scenarios/todo/shared'
import { failure } from '@/core/lib/assistant/scenarios/failure'
import { TODO_TALK_COPY as COPY } from '@/declarations/assistant/scenarios/todo'
import { LIVE_COORDINATION_COPY } from '@/declarations/lives/copy'
import type { LiveGap } from '@/types/live/coordination'
import type { ScenarioContext, ScenarioMove, ScenarioStep } from '@/types/organisation/scenario'
import { formatClock, toDateTimeInput } from '@/utils/format/time/dates'
import { wallToInstant } from '@/utils/format/time/zone'

const instantOf = (wall: string) => (wall ? wallToInstant(wall).toISOString() : null)

// The hole left in the live, told right away
const gapLines = (gaps: LiveGap[]): string[] => {
  if (gaps.length === 0) return []

  const ranges = gaps
    .map((gap) =>
      LIVE_COORDINATION_COPY.gapRange
        .replace('{from}', formatClock(gap.from))
        .replace('{to}', formatClock(gap.to))
    )
    .join(', ')

  return [LIVE_COORDINATION_COPY.gapAlert.replace('{ranges}', ranges)]
}

const send = async (
  { data, refresh }: ScenarioContext,
  accept: boolean,
  from: string,
  to: string
): Promise<ScenarioMove> => {
  const request = currentOf(data) as TalkOf<'coordination'>

  try {
    const { gaps } = await apiPost<{ gaps: LiveGap[] }>(API_ROUTES.liveCoordination(request.id), {
      accept,
      startsAt: instantOf(from),
      endsAt: instantOf(to),
    })
    refresh()
    const done = accept ? LIVE_COORDINATION_COPY.accepted : LIVE_COORDINATION_COPY.declined

    return settled(data, [done, ...gapLines(gaps)])
  } catch (error) {
    return onward(data, failure(error).say)
  }
}

// Hours of the live itself
const liveHours = (request: TalkOf<'coordination'>) => ({
  from: toDateTimeInput(request.startsAt),
  to: request.endsAt ? toDateTimeInput(request.endsAt) : '',
})

/**
 * Declines at once, or asks the hours offered
 * @return {Promise<ScenarioMove>} - Confirmation or the fields
 */

export const answerCoordination: ScenarioStep = async (context, answer) => {
  const hours = liveHours(currentOf(context.data) as TalkOf<'coordination'>)
  if (answer?.value !== 'yes') return send(context, false, hours.from, hours.to)

  return {
    say: [COPY.hoursPick],
    ask: { kind: 'hours', ...hours },
    next: 'coordinate',
  }
}

/**
 * Accepts on the hours picked
 * @return {Promise<ScenarioMove>} - Confirmation
 */

export const coordinate: ScenarioStep = async (context, answer) => {
  const [from = '', to = ''] = (answer?.value ?? '').split('/')

  return send(context, true, from, to)
}
