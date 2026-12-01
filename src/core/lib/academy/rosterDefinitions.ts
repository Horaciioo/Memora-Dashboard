import type { FilterDefinition } from '@/components/structures/data/lists/FilterBar'
import { NO_REFERENT_VALUE, ROSTER_COPY } from '@/declarations/academy/roster'
import { PARKOUR_PHASES } from '@/declarations/academy/parkour'
import { ACADEMY_JUNIOR_STATUS_REGISTRY } from '@/declarations/academy/registries'
import { PIM_PERIOD_REGISTRY } from '@/declarations/academy/timeline'
import type { FieldOption } from '@/types/content/forms'
import type { JuniorView } from '@/types/training/academy'

// Options in alphabetical order
const sorted = (options: FieldOption[]): FieldOption[] =>
  options.sort((first, second) => first.label.localeCompare(second.label, 'fr'))

// Referent dropdown
const referentFilter = (juniors: JuniorView[]): FilterDefinition => {
  const referents = new Map(
    juniors.flatMap((j) => (j.referent ? [[j.referent.id, j.referent]] : []))
  )

  return {
    name: 'referent',
    label: ROSTER_COPY.referent,
    allLabel: ROSTER_COPY.allReferents,
    options: [
      ...sorted([...referents.values()].map((r) => ({ value: r.id, label: r.name }))),
      { value: NO_REFERENT_VALUE, label: ROSTER_COPY.noReferent },
    ],
  }
}

// Status dropdown
const statusFilter = (): FilterDefinition => ({
  name: 'status',
  label: ROSTER_COPY.status,
  allLabel: ROSTER_COPY.allStatuses,
  options: ACADEMY_JUNIOR_STATUS_REGISTRY.keys.map((value) => ({
    value,
    label: ACADEMY_JUNIOR_STATUS_REGISTRY.label(value),
  })),
})

// Period dropdown
const periodFilter = (): FilterDefinition => ({
  name: 'period',
  label: ROSTER_COPY.period,
  allLabel: ROSTER_COPY.allPeriods,
  options: PIM_PERIOD_REGISTRY.keys.map((value) => ({
    value,
    label: PIM_PERIOD_REGISTRY.get(value).label,
  })),
})

// Phase dropdown
const phaseFilter = (): FilterDefinition => ({
  name: 'phase',
  label: ROSTER_COPY.phase,
  allLabel: ROSTER_COPY.allPhases,
  options: Object.entries(PARKOUR_PHASES).map(([value, phase]) => ({ value, label: phase.label })),
})

// Dispositif dropdown
const dispositifFilter = (juniors: JuniorView[]): FilterDefinition[] => {
  const found = new Map(
    juniors.flatMap((j) => (j.dispositif ? [[j.dispositif.id, j.dispositif]] : []))
  )
  if (found.size === 0) return []

  return [
    {
      name: 'dispositif',
      label: ROSTER_COPY.dispositif,
      allLabel: ROSTER_COPY.allDispositifs,
      options: sorted([...found.values()].map((d) => ({ value: d.id, label: d.name }))),
    },
  ]
}

/**
 * Dropdowns over a promotion's juniors
 * @param {JuniorView[]} juniors - Juniors of the promotion
 * @param {boolean} [withStatus] - Adds the status dropdown
 * @return {FilterDefinition[]} - Dropdowns
 */

export const rosterDefinitions = (
  juniors: JuniorView[],
  withStatus?: boolean
): FilterDefinition[] => [
  referentFilter(juniors),
  ...(withStatus ? [statusFilter()] : []),
  periodFilter(),
  phaseFilter(),
  ...dispositifFilter(juniors),
]
