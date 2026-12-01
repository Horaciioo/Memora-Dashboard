'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

import { useVisitedPaths } from '@/core/hooks/interaction/state/saved/useVisitedPaths'
import { ROUTES } from '@/declarations/navigation'

/**
 * Records each page opened
 * @return {null}
 */

export const VisitTracker = () => {
  const pathname = usePathname()
  const { remember } = useVisitedPaths()

  useEffect(() => {
    if (pathname !== ROUTES.dashboard) remember(pathname)
  }, [pathname, remember])

  return null
}
