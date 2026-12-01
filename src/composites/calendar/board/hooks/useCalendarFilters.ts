import { useEffect, useMemo, useState } from 'react'

import type { CalendarSidebarProps } from '@/composites/calendar/CalendarSidebar'
import { useCalendarFiltersStore } from '@/core/store/calendarFilters'
import { CALENDAR_KIND_REGISTRY, CALENDAR_LAYER_REGISTRY } from '@/declarations/calendar/registries'
import { useAuthContext } from '@/managers/infrastructure/Security/AuthManager'
import type { FieldOption } from '@/types/content/forms'
import { isolateChoice } from '@/utils/calendarFilters'
import type { CalendarLayerName } from '@/utils/constants/organisation/workflow'

/**
 * Layer kind & creator filters
 * @param {CalendarLayerName | undefined} onlyLayer - Calendar left on alone
 * @param {FieldOption[]} youtubers - Creators in perimeter
 * @return {Object} - Filters & sidebar props
 */

export const useCalendarFilters = (
  onlyLayer: CalendarLayerName | undefined,
  youtubers: FieldOption[]
) => {
  const { can } = useAuthContext()
  const store = useCalendarFiltersStore()
  const [search, setSearch] = useState('')
  // Home link solo
  const [soloLayer, setSoloLayer] = useState(onlyLayer ?? null)

  // Stored choices are read once mounted
  useEffect(() => {
    void useCalendarFiltersStore.persist.rehydrate()
  }, [])

  // Calendars this viewer may read
  const layers = useMemo(
    () =>
      CALENDAR_LAYER_REGISTRY.keys.filter((layer) => {
        const permission = CALENDAR_LAYER_REGISTRY.get(layer).permission

        return permission === null || can(permission)
      }),
    [can]
  )

  // Only switchable calendars hide
  const hiddenLayers = useMemo(
    () =>
      soloLayer
        ? layers.filter((layer) => layer !== soloLayer)
        : store.hiddenLayers.filter((layer) => layers.includes(layer)),
    [soloLayer, layers, store.hiddenLayers]
  )

  // First flip leaves the solo
  const flipLayer = (layer: CalendarLayerName) => {
    if (!soloLayer) return store.toggleLayer(layer)

    store.setHiddenLayers(hiddenLayers.filter((hidden) => hidden !== layer))
    setSoloLayer(null)
  }

  // One calendar alone
  const isolateLayer = (layer: CalendarLayerName) => {
    store.setHiddenLayers(isolateChoice(layers, hiddenLayers, layer))
    setSoloLayer(null)
  }

  const sidebar: Omit<CalendarSidebarProps, 'cursor' | 'unit' | 'onPick' | 'onCursor'> = {
    search,
    onSearch: setSearch,
    layers,
    hiddenLayers,
    onToggleLayer: flipLayer,
    onIsolateLayer: isolateLayer,
    hiddenKinds: store.hiddenKinds,
    onToggleKind: store.toggleKind,
    onIsolateKind: (kind) =>
      store.setHiddenKinds(isolateChoice(CALENDAR_KIND_REGISTRY.keys, store.hiddenKinds, kind)),
    youtubers,
    hiddenCreators: store.hiddenCreators,
    onToggleCreator: store.toggleCreator,
    onIsolateCreator: (creatorId) =>
      store.setHiddenCreators(
        isolateChoice(
          youtubers.map((creator) => creator.value),
          store.hiddenCreators,
          creatorId
        )
      ),
  }

  return {
    search,
    setSearch,
    hiddenLayers,
    hiddenKinds: store.hiddenKinds,
    hiddenCreators: store.hiddenCreators,
    sidebar,
  }
}

export type CalendarFilters = ReturnType<typeof useCalendarFilters>
