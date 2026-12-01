import { answerAbsence, note, review } from '@/core/lib/assistant/scenarios/todo/absence'
import { answerCall, callHours, callWindow } from '@/core/lib/assistant/scenarios/todo/call'
import { answerCoordination, coordinate } from '@/core/lib/assistant/scenarios/todo/coordination'
import { answerDeparture, merge } from '@/core/lib/assistant/scenarios/todo/departure'
import { bringUp } from '@/core/lib/assistant/scenarios/todo/lines'
import {
  currentOf,
  itemsOf,
  labelOf,
  LATER,
  onward,
} from '@/core/lib/assistant/scenarios/todo/shared'
import { useRecapAgenda } from '@/core/store/recapAgenda'
import { TODO_TALK_COPY as COPY } from '@/declarations/assistant/scenarios/todo'
import { TASK_GROUPS } from '@/declarations/personal/groups'
import type { HomeTalk } from '@/types/people/personal'
import type { Scenario, ScenarioStep } from '@/types/organisation/scenario'
import { fillTemplate } from '@/utils/format/text/strings'

const ANSWERS: Record<Exclude<HomeTalk['kind'], 'task'>, ScenarioStep> = {
  call: answerCall,
  absence: answerAbsence,
  coordination: answerCoordination,
  departure: answerDeparture,
}

// Opens a conversation of its own, several things listed on the side
const walk: ScenarioStep = async ({ data }) => {
  const items = itemsOf(data)
  const count = items.length
  const title = TASK_GROUPS[data.group]?.title
  const agenda = useRecapAgenda.getState()
  if (title && count > 1) agenda.walk(title, items.map(labelOf))
  else agenda.clear()

  return {
    topic: title,
    say: count > 1 ? [fillTemplate(COPY.several, { n: String(count) })] : [],
    data: { index: '0' },
    next: 'item',
  }
}

// One thing brought up, or the end of the walk
const item: ScenarioStep = async ({ data }) => {
  const current = currentOf(data)
  useRecapAgenda.getState().focus(current ? `${Number(data.index || 0)}` : null)
  if (!current) return { say: [COPY.done] }

  const items = itemsOf(data)

  return bringUp(current, {
    isLast: Number(data.index) === items.length - 1,
    canMerge: items.filter((one) => one.kind === 'departure' && one.mergeable).length > 1,
  })
}

// The answer goes to the kind of thing on the table
const answer: ScenarioStep = async (context, given) => {
  const current = currentOf(context.data)
  if (!current || given?.value === 'stop') return { say: [COPY.kept] }
  if (current.kind === 'task') return onward(context.data)
  if (given?.value === LATER) return onward(context.data, [COPY.kept])

  return ANSWERS[current.kind](context, given)
}

/**
 * Memora walks the member through what waits for them on the home
 * @type {Scenario}
 */

export const TODO_SCENARIO: Scenario = {
  entries: { walk: 'walk' },
  steps: {
    walk,
    item,
    answer,
    callWindow,
    callHours,
    note,
    review,
    coordinate,
    merge,
  },
}
