import { milestoneIndex } from '@/core/lib/academy/journey/parkourTimeline'
import type { ParkourPhase } from '@/core/lib/academy/journey/parkour'
import { NO_REFERENT_VALUE } from '@/declarations/academy/roster'
import { PARKOUR_MILESTONES } from '@/declarations/academy/timeline'
import type { PimPeriodName } from '@/declarations/academy/timeline'
import type { JuniorView } from '@/types/training/academy'

/**
 * Roster filter values
 * @typedef {Record<string, string>} RosterValues
 */

export type RosterValues = Record<string, string>

/**
 * Alphabetical order of two juniors
 * @param {Pick<JuniorView, 'displayName'>} first - One junior
 * @param {Pick<JuniorView, 'displayName'>} second - Another junior
 * @return {number} - Sort order
 */

export const byName = (
  first: Pick<JuniorView, 'displayName'>,
  second: Pick<JuniorView, 'displayName'>
): number => first.displayName.localeCompare(second.displayName, 'fr', { sensitivity: 'base' })

/**
 * Period a phase belongs to
 * @param {ParkourPhase} phase - Phase of a junior
 * @return {PimPeriodName} - Period
 */

export const periodOfPhase = (phase: ParkourPhase): PimPeriodName =>
  PARKOUR_MILESTONES[milestoneIndex(phase)].period

// Letters without accents or case
const plain = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

// Test per filter
const TESTS: Record<string, (junior: JuniorView, value: string) => boolean> = {
  q: (junior, value) => plain(junior.displayName).includes(plain(value)),
  referent: (junior, value) =>
    value === NO_REFERENT_VALUE ? junior.referent === null : junior.referent?.id === value,
  status: (junior, value) => junior.status === value,
  period: (junior, value) => periodOfPhase(junior.phase) === value,
  phase: (junior, value) => junior.phase === value,
  dispositif: (junior, value) => junior.dispositif?.id === value,
}

/**
 * Filter juniors alphabetically
 * @param {JuniorView[]} juniors - Juniors of the promotion
 * @param {RosterValues} values - Value of each filter
 * @param {(junior: JuniorView) => boolean} [keep] - Extra test
 * @return {JuniorView[]} - Juniors kept
 */

export const filterRoster = (
  juniors: JuniorView[],
  values: RosterValues,
  keep: (junior: JuniorView) => boolean = () => true
): JuniorView[] =>
  juniors
    .filter(
      (junior) =>
        keep(junior) &&
        Object.entries(values).every(
          ([name, value]) => !value || !TESTS[name] || TESTS[name](junior, value)
        )
    )
    .sort(byName)
