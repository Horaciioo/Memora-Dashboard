import type { ScenarioId } from '@/types/organisation/scenario'

/**
 * Talks offered on arrival
 * @type {readonly { label: string, scenario: ScenarioId, entry: string, cover: string }[]}
 */

export const INTELLIGENCE_STARTERS: readonly {
  label: string
  scenario: ScenarioId
  entry: string
  cover: 'coverRecap' | 'coverAbsence'
}[] = [
  { label: 'Récap', scenario: 'recap', entry: 'recap', cover: 'coverRecap' },
  { label: 'Absence', scenario: 'absence', entry: 'offer', cover: 'coverAbsence' },
]
