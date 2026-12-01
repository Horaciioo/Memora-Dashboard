'use client'

import { useSignalRefresh } from '@/core/hooks/interaction/state/useSignalRefresh'
import { API_ROUTES } from '@/core/lib/api/routes'
import { LIVE_STREAM_EVENTS } from '@/declarations/lives/topics'

/**
 * Server views redraw on status
 * @return {null}
 */

export const LiveSignalListener = () => {
  useSignalRefresh(API_ROUTES.livesStream, LIVE_STREAM_EVENTS.status)

  return null
}
