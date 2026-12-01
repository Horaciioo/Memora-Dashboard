import { apiPost } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { departureChoices } from '@/core/lib/assistant/scenarios/todo/lines'
import {
  currentOf,
  itemsOf,
  LATER_CHOICE,
  onward,
  settled,
  type TalkOf,
} from '@/core/lib/assistant/scenarios/todo/shared'
import { failure } from '@/core/lib/assistant/scenarios/failure'
import { useRecapAgenda } from '@/core/store/recapAgenda'
import { DERANK_COPY } from '@/declarations/academy/derank'
import { DEPARTURE_COPY } from '@/declarations/academy/parkour'
import { TODO_TALK_COPY as COPY } from '@/declarations/assistant/scenarios/todo'
import type { HomeTalk } from '@/types/people/personal'
import type { ScenarioMove, ScenarioStep } from '@/types/organisation/scenario'

// Departures that may share one message
const mergeablesOf = (data: Record<string, string>): TalkOf<'departure'>[] =>
  itemsOf(data).filter(
    (item: HomeTalk): item is TalkOf<'departure'> => item.kind === 'departure' && item.mergeable
  )

// Same announcement, still waiting to be published
const again = (data: Record<string, string>, line: string): ScenarioMove => {
  const departure = currentOf(data) as TalkOf<'departure'>
  const canMerge = departure.mergeable && mergeablesOf(data).length > 1

  return {
    say: [line, COPY.departureAgain],
    ask: { kind: 'choices', choices: [...departureChoices(canMerge), LATER_CHOICE] },
    next: 'answer',
  }
}

const askMerge = (data: Record<string, string>, say: string[]): ScenarioMove => ({
  say,
  ask: {
    kind: 'multi',
    choices: mergeablesOf(data).map(({ id, name }) => ({ value: id, label: name })),
  },
  next: 'merge',
})

/**
 * Copies, publishes or gathers the announcement
 * @return {Promise<ScenarioMove>} - Confirmation or the next question
 */

export const answerDeparture: ScenarioStep = async ({ data, refresh }, answer) => {
  const departure = currentOf(data) as TalkOf<'departure'>
  if (answer?.value === 'merge') return askMerge(data, [COPY.mergeAsk])

  if (answer?.value === 'copy') {
    try {
      await navigator.clipboard.writeText(departure.body)

      return again(data, DEPARTURE_COPY.copied)
    } catch {
      return again(data, COPY.copyFailed)
    }
  }

  try {
    await apiPost(API_ROUTES.departure(departure.id), {})
    refresh()

    return settled(data, [DEPARTURE_COPY.published])
  } catch (error) {
    return onward(data, failure(error).say)
  }
}

/**
 * Gathers the departures picked, their new message read from the home afterwards
 * @return {Promise<ScenarioMove>} - Confirmation, the talk ends there
 */

export const merge: ScenarioStep = async ({ data, refresh }, answer) => {
  const ids = (answer?.value ?? '').split(',').filter(Boolean)
  if (ids.length < 2) return askMerge(data, [COPY.mergeShort])

  try {
    await apiPost(API_ROUTES.departuresMerge, { ids })
    refresh()
    itemsOf(data).forEach((item, place) => {
      if (item.kind === 'departure' && ids.includes(item.id)) {
        useRecapAgenda.getState().finish(`${place}`)
      }
    })

    return { say: [DERANK_COPY.merged] }
  } catch (error) {
    return failure(error)
  }
}
