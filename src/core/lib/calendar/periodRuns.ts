import type { CalendarEntry } from '@/types/organisation/calendar'

/**
 * Stretch of period in grid row
 * @typedef {Object} PeriodRun
 * @property {CalendarEntry} entry - Period
 * @property {number} row - Index of the row
 * @property {number} from - First column
 * @property {number} to - Last column
 * @property {boolean} opens - Period starts on first run day
 * @property {boolean} closes - Period ends on last run day
 */

export interface PeriodRun {
  entry: CalendarEntry
  row: number
  from: number
  to: number
  opens: boolean
  closes: boolean
}

/**
 * Cut periods into grid row runs
 * @param {string[][]} rows - Day keys of each row
 * @param {(dayKey: string) => CalendarEntry[]} periodsOn - Periods running under a day
 * @param {(entry: CalendarEntry) => string} firstDay - First ISO day of a period
 * @param {(entry: CalendarEntry) => string} lastDay - Last ISO day of a period
 * @return {PeriodRun[]} - Runs
 */

export const periodRuns = (
  rows: string[][],
  periodsOn: (dayKey: string) => CalendarEntry[],
  firstDay: (entry: CalendarEntry) => string,
  lastDay: (entry: CalendarEntry) => string
): PeriodRun[] => {
  const runs: PeriodRun[] = []

  rows.forEach((row, rowIndex) => {
    const open = new Map<string, PeriodRun>()

    row.forEach((dayKey, column) => {
      const here = periodsOn(dayKey)

      for (const entry of here) {
        const run = open.get(entry.id)
        if (run) {
          run.to = column
          run.closes = lastDay(entry) === dayKey
          continue
        }

        const created: PeriodRun = {
          entry,
          row: rowIndex,
          from: column,
          to: column,
          opens: firstDay(entry) === dayKey,
          closes: lastDay(entry) === dayKey,
        }
        open.set(entry.id, created)
        runs.push(created)
      }
    })
  })

  return runs
}
