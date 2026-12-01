'use client'

import { useEffect, useState } from 'react'

import { prefersReducedMotion } from '@/utils/motion'

/**
 * Whether a moment has passed
 * @param {number} at - Moment awaited
 * @return {boolean} - Passed
 */

export const useReached = (at: number): boolean => {
  const [reached, setReached] = useState(0)

  useEffect(() => {
    const timer = window.setTimeout(() => setReached(at), Math.max(0, at - Date.now()))

    return () => window.clearTimeout(timer)
  }, [at])

  return reached >= at || prefersReducedMotion()
}
