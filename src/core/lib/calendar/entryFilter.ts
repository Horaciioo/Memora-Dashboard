import { layerOfEntry } from '@/declarations/calendar/registries'
import type { CalendarEntry } from '@/types/organisation/calendar'
import type { CalendarLayerName } from '@/utils/constants/organisation/workflow'

export interface EntryFilter {
  focusEntryId?: string
  hiddenLayers: CalendarLayerName[]
  hiddenKinds: string[]
  hiddenCreators: string[]
  search: string
}

/**
 * Entries kept by filters
 * @param {CalendarEntry[]} entries - Entries loaded
 * @param {EntryFilter} filter - Hidden layers & search
 * @return {CalendarEntry[]} - Entries kept
 */

export const filterEntries = (entries: CalendarEntry[], filter: EntryFilter): CalendarEntry[] => {
  const term = filter.search.trim().toLowerCase()

  return entries.filter((entry) => {
    if (entry.id === filter.focusEntryId) return true
    if (filter.hiddenLayers.includes(layerOfEntry(entry))) return false
    if (filter.hiddenKinds.includes(entry.kind)) return false
    if (entry.youtuberId && filter.hiddenCreators.includes(entry.youtuberId)) return false

    return term.length === 0 || entry.title.toLowerCase().includes(term)
  })
}

/**
 * Entries a selection stands for
 * @param {CalendarEntry[]} visible - Entries on screen
 * @param {string[]} selection - Selected ids
 * @param {CalendarEntry[]} entries - Every entry loaded
 * @return {CalendarEntry[]} - Selected entries
 */

export const selectedEntries = (
  visible: CalendarEntry[],
  selection: string[],
  entries: CalendarEntry[]
): CalendarEntry[] => {
  // Open slot stretch stands for slots
  const ids = new Set(
    visible
      .filter((entry) => selection.includes(entry.id))
      .flatMap((entry) =>
        entry.slot === 'range' ? (entry.values.rangeIds as string[]) : [entry.id]
      )
  )

  return entries.filter((entry) => ids.has(entry.id))
}
