'use client'

import { useSignalRefresh } from '@/core/hooks/interaction/state/useSignalRefresh'
import { API_ROUTES } from '@/core/lib/api/routes'
import { JOURNAL_SIGNAL } from '@/declarations/system/signals'

/**
 * Logs reread on write
 * @return {null}
 */

export const JournalSignalListener = () => {
  useSignalRefresh(API_ROUTES.journalStream, JOURNAL_SIGNAL.event)

  return null
}
