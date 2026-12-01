'use client'

import { useEffect, useState } from 'react'

import { PLAY_LOADING } from '@/declarations/play'

/**
 * Bar eases toward ceiling on load
 * @return {number} - Progress
 */

export const usePlayLoadingProgress = (): number => {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const timer = setInterval(
      () => setValue((now) => now + (PLAY_LOADING.ceiling - now) * PLAY_LOADING.ease),
      PLAY_LOADING.tickMs
    )

    return () => clearInterval(timer)
  }, [])

  return value
}
