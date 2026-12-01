import { TODO_TALK_COPY as COPY } from '@/declarations/assistant/scenarios/todo'
import { useRecapAgenda } from '@/core/store/recapAgenda'
import type { HomeTalk } from '@/types/people/personal'
import type { ScenarioChoice, ScenarioMove } from '@/types/organisation/scenario'

/**
 * Thing of one kind
 * @type {Extract<HomeTalk, { kind: HomeTalk['kind'] }>}
 */

export type TalkOf<Kind extends HomeTalk['kind']> = Extract<HomeTalk, { kind: Kind }>

/**
 * Answer leaving the thing for another time
 * @type {string}
 */

export const LATER = 'later'

/** @type {ScenarioChoice} */

export const LATER_CHOICE: ScenarioChoice = { value: LATER, label: COPY.later }

/**
 * Things carried by the talk
 * @param {Record<string, string>} data - Values kept
 * @return {HomeTalk[]} - Things in order
 */

export const itemsOf = (data: Record<string, string>): HomeTalk[] =>
  JSON.parse(data.items || '[]') as HomeTalk[]

/**
 * Thing being talked about
 * @param {Record<string, string>} data - Values kept
 * @return {HomeTalk | undefined} - Thing, none past the end
 */

export const currentOf = (data: Record<string, string>): HomeTalk | undefined =>
  itemsOf(data)[Number(data.index || 0)]

/**
 * Strikes the thing on the side, then moves on
 * @param {Record<string, string>} data - Values kept
 * @param {ScenarioMove['say']} say - Lines said first
 * @return {ScenarioMove} - Move
 */

export const settled = (data: Record<string, string>, say: ScenarioMove['say']): ScenarioMove => {
  useRecapAgenda.getState().finish(`${Number(data.index || 0)}`)

  return onward(data, say)
}

/**
 * Short name of a thing on the side
 * @param {HomeTalk} item - Thing
 * @return {string} - Name
 */

export const labelOf = (item: HomeTalk): string => {
  if (item.kind === 'coordination') return item.creator
  if (item.kind === 'absence' || item.kind === 'departure') return item.name

  return item.title
}

/**
 * On to the following thing
 * @param {Record<string, string>} data - Values kept
 * @param {ScenarioMove['say']} [say] - Lines said first
 * @return {ScenarioMove} - Move
 */

export const onward = (
  data: Record<string, string>,
  say: ScenarioMove['say'] = []
): ScenarioMove => ({
  say,
  data: { index: String(Number(data.index || 0) + 1) },
  next: 'item',
})
