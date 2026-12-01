import { startTransition } from 'react'

import { coalesce } from '@/core/lib/realtime/coalesce'
import { REALTIME_SETTINGS } from '@/declarations/system/infrastructure/realtime'

// Latest page read handed in
let latest: () => void = () => undefined

// First signal reads at once
const refresher = coalesce(() => startTransition(latest), REALTIME_SETTINGS.refreshCoalesceMs)

/**
 * Read the page again
 * @param {() => void} refresh - Page read
 * @return {void}
 */

export const queueRefresh = (refresh: () => void): void => {
  latest = refresh
  refresher.request()
}
