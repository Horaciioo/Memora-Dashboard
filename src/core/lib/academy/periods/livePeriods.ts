import type { JuniorLiveView, PeriodView } from '@/types/training/parkour'

type PeriodKey = PeriodView['key']

// Periods always announced
const ANNOUNCED: PeriodKey[] = ['periodOne', 'periodTwo']
const ORDER: PeriodKey[] = ['periodOne', 'periodTwo', 'periodThree']

/**
 * Lives of one period
 * @typedef {Object} PeriodLives
 * @property {PeriodKey} key - Which period
 * @property {JuniorLiveView[]} lives - Its lives
 * @property {'current' | 'past' | 'upcoming'} state - Where the period stands
 */

export interface PeriodLives {
  key: PeriodKey
  lives: JuniorLiveView[]
  state: 'current' | 'past' | 'upcoming'
}

/**
 * Cut lives into periods
 * @param {JuniorLiveView[]} lives - Lives of the junior
 * @param {PeriodView[]} periods - Dated periods in running order
 * @param {Date} now - Reading time
 * @return {PeriodLives[]} - One group per announced period
 */

export const groupLivesByPeriod = (
  lives: JuniorLiveView[],
  periods: PeriodView[],
  now: Date = new Date()
): PeriodLives[] => {
  const keys = ORDER.filter((key) => ANNOUNCED.includes(key) || periods.some((p) => p.key === key))
  const startOf = (key: PeriodKey) => periods.find((period) => period.key === key)?.startsAt
  const started = keys.filter((key) => {
    const day = startOf(key)

    return day !== undefined && +new Date(day) <= +now
  })
  const current = started.at(-1)
  const owner = (live: JuniorLiveView) =>
    started.findLast((key) => +new Date(startOf(key) as string) <= +new Date(live.startsAt)) ??
    started[0]

  return keys.map((key) => ({
    key,
    lives: lives.filter((live) => owner(live) === key),
    state: key === current ? 'current' : started.includes(key) ? 'past' : 'upcoming',
  }))
}
