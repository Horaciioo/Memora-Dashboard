'use client'

import { useSyncExternalStore } from 'react'
import { MOBILE_SHELL_QUERY } from '@/declarations/ui/responsive'

/**
 * Subscribe to a media query
 * @param {string} query - matchMedia query
 * @return {boolean} - Query currently matches
 */

export const useMediaQuery = (query: string): boolean =>
  useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)

      return () => mql.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    // Server & first paint assume wide
    () => false
  )

/**
 * True while mobile shell on screen
 * @return {boolean} - Mobile shell active
 */

export const useIsMobileShell = (): boolean => useMediaQuery(MOBILE_SHELL_QUERY)
