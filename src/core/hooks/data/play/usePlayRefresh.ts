'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

import { queueRefresh } from '@/core/lib/realtime/refresh'
import { listenRealtime } from '@/core/lib/realtime/socket'
import { PLAY_STREAM_EVENTS } from '@/declarations/play/progress/topics'
import { REALTIME_EVENTS } from '@/declarations/system/infrastructure/realtime'

// Events moving more than board
const PAGE_EVENTS: string[] = [PLAY_STREAM_EVENTS.changed, REALTIME_EVENTS.resync]

/**
 * Read page on Play seats
 * @param {string} topic - Topic
 * @return {void}
 */

export const usePlayRefresh = (topic: string): void => {
  const router = useRouter()

  useEffect(
    () =>
      listenRealtime(topic, (event) => {
        if (PAGE_EVENTS.includes(event)) queueRefresh(() => router.refresh())
      }),
    [router, topic]
  )
}
