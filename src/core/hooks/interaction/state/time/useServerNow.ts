'use client'

import { useEffect, useRef, useState } from 'react'

// Clock tick
const TICK_MS = 200

/**
 * Current time on the server clock
 * @param {Date | string} serverTime - Server time of the latest read
 * @return {number} - Now
 */

export const useServerNow = (serverTime: Date | string): number => {
  const read = new Date(serverTime).getTime()
  const [now, setNow] = useState(read)
  // Old router page refreshed by push
  const offset = useRef<number | null>(null)

  useEffect(() => {
    const next = read - Date.now()
    offset.current = offset.current === null ? next : Math.max(offset.current, next)
  }, [read])

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (offset.current !== null) setNow(Date.now() + offset.current)
    }, TICK_MS)

    return () => window.clearInterval(timer)
  }, [])

  return now
}
