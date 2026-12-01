'use client'

import { useEffect, useState } from 'react'

import { ASSISTANT_SETTINGS } from '@/declarations/assistant/settings'
import { prefersReducedMotion } from '@/utils/motion'

/**
 * Letters Memora wrote on screen
 * @param {number} total - Letters in all
 * @param {number} [after] - Letters written elsewhere first
 * @param {number} [waitMs] - Wait before first letter
 * @return {number} - Letters shown
 */

export const useWritten = (total: number, after: number = 0, waitMs: number = 0): number => {
  const isCalm = prefersReducedMotion()
  const [count, setCount] = useState(isCalm ? total : 0)
  const step = ASSISTANT_SETTINGS.typingMsPerChar

  useEffect(() => {
    if (count >= total) return

    // Uneven bursts feel written
    const { typingBurstMin: min, typingBurstMax: max } = ASSISTANT_SETTINGS
    const burst = min + Math.floor(Math.random() * Math.max(max - min + 1, 1))
    // Prior wait spent once
    const lead = count === 0 ? waitMs + after * step : 0
    const timer = window.setTimeout(
      () => setCount((current) => current + burst),
      lead + burst * step
    )

    return () => window.clearTimeout(timer)
  }, [count, total, after, waitMs, step])

  return Math.min(count, total)
}
