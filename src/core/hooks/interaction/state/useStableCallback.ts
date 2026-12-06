'use client'

import { useCallback, useLayoutEffect, useRef } from 'react'

/**
 * Same function across renders
 * @param {(...args: A) => R} callback - Latest behaviour
 * @return {(...args: A) => R} - Stable caller for event handlers
 */

export const useStableCallback = <A extends unknown[], R>(
  callback: (...args: A) => R
): ((...args: A) => R) => {
  const latest = useRef(callback)
  useLayoutEffect(() => {
    latest.current = callback
  })

  return useCallback((...args: A) => latest.current(...args), [])
}
