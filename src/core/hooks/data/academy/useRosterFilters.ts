'use client'

import { useMemo, useState } from 'react'

import type { FilterBarProps, FilterDefinition } from '@/components/structures/data/lists/FilterBar'
import { filterRoster } from '@/core/lib/academy/roster'
import { rosterDefinitions } from '@/core/lib/academy/rosterDefinitions'
import { ROSTER_COPY } from '@/declarations/academy/roster'
import type { JuniorView } from '@/types/training/academy'

/**
 * Extra roster filter
 * @typedef {Object} ExtraRosterFilter
 * @property {FilterDefinition} definition - Dropdown
 * @property {(junior: JuniorView, value: string) => boolean} keep - Whether a junior stays
 */

export interface ExtraRosterFilter {
  definition: FilterDefinition
  keep: (junior: JuniorView, value: string) => boolean
}

/**
 * Filters & alphabetical list of juniors
 * @typedef {Object} RosterFilters
 * @property {JuniorView[]} visible - Juniors kept in order
 * @property {boolean} isFiltered - A filter is set
 * @property {FilterBarProps} bar - Props of the filter bar
 */

export interface RosterFilters {
  visible: JuniorView[]
  isFiltered: boolean
  bar: FilterBarProps
}

/**
 * Roster filters & order
 * @param {JuniorView[]} juniors - Juniors of the promotion
 * @param {{ withStatus?: boolean, extra?: ExtraRosterFilter }} [options] - Filters beyond the common ones
 * @return {RosterFilters} - Kept juniors & bar props
 */

export const useRosterFilters = (
  juniors: JuniorView[],
  { withStatus, extra }: { withStatus?: boolean; extra?: ExtraRosterFilter } = {}
): RosterFilters => {
  const [values, setValues] = useState<Record<string, string>>({})
  const filters = useMemo(
    () => [...rosterDefinitions(juniors, withStatus), ...(extra ? [extra.definition] : [])],
    [juniors, withStatus, extra]
  )

  const isFiltered = Object.values(values).some(Boolean)
  const extraValue = extra ? (values[extra.definition.name] ?? '') : ''
  const visible = filterRoster(juniors, values, (junior) =>
    extra && extraValue ? extra.keep(junior, extraValue) : true
  )

  return {
    visible,
    isFiltered,
    bar: {
      searchLabel: ROSTER_COPY.search,
      search: values.q ?? '',
      onSearch: (value) => setValues((current) => ({ ...current, q: value })),
      filters,
      values,
      onFilter: (name, value) => setValues((current) => ({ ...current, [name]: value })),
      onReset: () => setValues({}),
      isFiltered,
    },
  }
}
