'use client'

import { useSignalRefresh } from '@/core/hooks/interaction/state/useSignalRefresh'
import { API_ROUTES } from '@/core/lib/api/routes'
import { ACCESS_SIGNAL } from '@/declarations/system/signals'

/**
 * Server views redraw on rights
 * @return {null}
 */

export const AccessSignalListener = () => {
  useSignalRefresh(API_ROUTES.accessStream, ACCESS_SIGNAL.event)

  return null
}
