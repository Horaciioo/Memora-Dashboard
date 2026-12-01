import { LATER_CHOICE, type TalkOf } from '@/core/lib/assistant/scenarios/todo/shared'
import { ABSENCE_COPY } from '@/declarations/absences/copy'
import { DEPARTURE_COPY } from '@/declarations/academy/parkour'
import { DERANK_COPY } from '@/declarations/academy/derank'
import { TODO_TALK_COPY as COPY } from '@/declarations/assistant/scenarios/todo'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { LIVE_COORDINATION_COPY } from '@/declarations/lives/copy'
import type { HomeTalk } from '@/types/people/personal'
import type { ScenarioChoice, ScenarioLine, ScenarioMove } from '@/types/organisation/scenario'
import { fillTemplate } from '@/utils/format/text/strings'
import { formatClock, formatDay } from '@/utils/format/time/dates'

/**
 * Title, day and hours of a dated thing, in one sentence
 * @param {{ title: string, startsAt: string, endsAt: string | null }} event - Dated thing
 * @return {string} - Sentence
 */

export const whenLine = (event: {
  title: string
  startsAt: string
  endsAt: string | null
}): string =>
  fillTemplate(event.endsAt ? COPY.whenSpan : COPY.when, {
    title: event.title,
    day: formatDay(event.startsAt),
    from: formatClock(event.startsAt),
    to: event.endsAt ? formatClock(event.endsAt) : '',
  })

// Lines, then the answers waited for
const asking = (say: ScenarioLine[], choices: ScenarioChoice[]): ScenarioMove => ({
  say,
  ask: { kind: 'choices', choices: [...choices, LATER_CHOICE] },
  next: 'answer',
})

/**
 * Gestures offered on a departure announcement
 * @param {boolean} canMerge - Other departures may join it
 * @return {ScenarioChoice[]} - Answers
 */

export const departureChoices = (canMerge: boolean): ScenarioChoice[] => [
  { value: 'copy', label: DEPARTURE_COPY.copy },
  { value: 'publish', label: DEPARTURE_COPY.publish, tone: 'success' },
  ...(canMerge ? [{ value: 'merge', label: DERANK_COPY.mergeTitle }] : []),
]

const callMove = (call: TalkOf<'call'>) =>
  asking(
    [COPY.callAsked, whenLine(call), COPY.callAsk],
    [
      { value: 'yes', label: CALENDAR_COPY.respondPresent, tone: 'success' },
      { value: 'no', label: CALENDAR_COPY.respondAbsent, tone: 'danger' },
    ]
  )

const absenceMove = (absence: TalkOf<'absence'>) =>
  asking(
    [
      fillTemplate(COPY.absenceAsked, { name: absence.name, span: absence.span }),
      absence.reason
        ? fillTemplate(COPY.absenceReason, { reason: absence.reason })
        : COPY.absenceNoReason,
      COPY.absenceAsk,
    ],
    [
      { value: 'yes', label: ABSENCE_COPY.approve, tone: 'success' },
      { value: 'no', label: ABSENCE_COPY.refuse, tone: 'danger' },
    ]
  )

const coordinationMove = (request: TalkOf<'coordination'>) =>
  asking(
    [
      fillTemplate(COPY.coordinationAsked, { creator: request.creator }),
      whenLine(request),
      COPY.coordinationAsk,
    ],
    [
      { value: 'yes', label: LIVE_COORDINATION_COPY.accept, tone: 'success' },
      { value: 'no', label: LIVE_COORDINATION_COPY.decline, tone: 'danger' },
    ]
  )

const departureMove = (departure: TalkOf<'departure'>, canMerge: boolean) =>
  asking(
    [
      {
        text: fillTemplate(COPY.departureAsked, { name: departure.name }),
        items: departure.body.split('\n').filter(Boolean),
      },
      COPY.departureAsk,
    ],
    departureChoices(canMerge && departure.mergeable)
  )

// Walkthrough read as plain lines, markdown marks dropped
const guideLines = (guide: string): string[] =>
  guide
    .split('\n')
    .map((line) => line.replace(/^[\s#>*-]+|\*\*|`/g, '').trim())
    .filter(Boolean)

// A task is done on its page: Memora explains it and points there
const taskMove = (task: TalkOf<'task'>, isLast: boolean): ScenarioMove => {
  const say: ScenarioLine[] = [
    task.title,
    ...[task.context, task.description].filter((line): line is string => Boolean(line)),
    ...(task.dueAt ? [fillTemplate(COPY.dueOn, { day: formatDay(task.dueAt) })] : []),
    ...(task.guide ? [{ text: COPY.guide, items: guideLines(task.guide) }] : []),
    { text: COPY.where, link: { label: task.destination ?? COPY.go, href: task.href } },
  ]
  if (isLast) return { say }

  return {
    say,
    ask: {
      kind: 'choices',
      choices: [
        { value: 'next', label: COPY.onward },
        { value: 'stop', label: COPY.enough },
      ],
    },
    next: 'answer',
  }
}

/**
 * How Memora brings one thing up
 * @param {HomeTalk} item - Thing
 * @param {{ isLast: boolean, canMerge: boolean }} place - Where it stands in the walk
 * @return {ScenarioMove} - Her lines and the answers
 */

export const bringUp = (
  item: HomeTalk,
  place: { isLast: boolean; canMerge: boolean }
): ScenarioMove => {
  if (item.kind === 'call') return callMove(item)
  if (item.kind === 'absence') return absenceMove(item)
  if (item.kind === 'coordination') return coordinationMove(item)
  if (item.kind === 'departure') return departureMove(item, place.canMerge)

  return taskMove(item, place.isLast)
}
