'use client'

import { useEffect } from 'react'

import { wipeOfflinePages } from '@/core/lib/pages/offline/store'

/**
 * Erase offline pages when signed out
 * @return {null}
 */

export const OfflineWipe = () => {
  useEffect(() => {
    void wipeOfflinePages()
  }, [])

  return null
}
