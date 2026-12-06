'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useState } from 'react'

import { matchTabPath, tabHref } from '@/core/lib/navigation/tabPath'
import { TAB_QUERY, type TabSurface } from '@/declarations/navigation/tabRoutes'

/**
 * Open tab carried by the address
 * @param {TabSurface} [surface] - Tabbed page if any
 * @param {string} [fallback] - Tab of a bare address
 * @return {Object} - Tab & setter
 */

export const useRoutedTab = (surface?: TabSurface, fallback?: string) => {
  const pathname = usePathname()
  const params = useSearchParams()
  const [local, setLocal] = useState(fallback)
  // Null when embedded elsewhere
  const match = surface ? matchTabPath(surface, pathname) : null
  const asked = match ? (match.tab ?? params.get(TAB_QUERY) ?? undefined) : undefined

  const setTab = (next: string) => {
    setLocal(next)
    if (!match) return

    const query = new URLSearchParams(params.toString())
    query.delete(TAB_QUERY)
    const search = query.size > 0 ? `?${query}` : ''
    // No server round trip
    window.history.replaceState(null, '', `${tabHref(match.base, next)}${search}`)
  }

  return { tab: asked ?? local, setTab, isRouted: match !== null, isAddressed: asked !== undefined }
}
