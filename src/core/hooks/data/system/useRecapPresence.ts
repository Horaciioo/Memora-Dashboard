'use client'

import { useEffect } from 'react'

import { checkRecap, markPresent, refreshRecap } from '@/core/lib/recap/client'
import { RECAP_SETTINGS } from '@/declarations/configurations/settings'

/**
 * Tell recap when member returns
 * @return {void}
 */

export const useRecapPresence = (): void => {
  useEffect(() => {
    const isHere = () => document.visibilityState === 'visible'
    const stamp = () => void markPresent().catch(() => undefined)
    const settle = (visit?: Parameters<typeof checkRecap>[0]) =>
      void checkRecap(visit).catch(() => undefined)
    const [navigation] = performance.getEntriesByType('navigation')
    const isReload = (navigation as PerformanceNavigationTiming | undefined)?.type === 'reload'
    // Out-of-sight page visited first look
    let isUnseen = !isHere()

    const beat = () => {
      if (isHere()) stamp()
    }
    const refresh = () => {
      if (isHere()) void refreshRecap().catch(() => undefined)
    }
    const onVisibility = () => {
      if (!isHere()) {
        // Never seen yet
        if (!isUnseen) stamp()

        return
      }

      settle({ isArrival: isUnseen })
      isUnseen = false
    }

    if (!isUnseen) settle({ isArrival: true, isReload })
    const fresher = window.setInterval(refresh, RECAP_SETTINGS.refreshMs)
    const timer = window.setInterval(beat, RECAP_SETTINGS.heartbeatMs)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      window.clearInterval(timer)
      window.clearInterval(fresher)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])
}
