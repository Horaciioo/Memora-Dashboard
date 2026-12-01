'use client'

import { useState } from 'react'

import { useModPreferences } from '@/core/hooks/interaction/state/moderation/useModPreferences'
import { moveById } from '@/core/lib/modview/view/order'
import { REASON_LIMITS } from '@/declarations/modview/actions/reasons'
import type { ModReasonKind, ModSavedReason } from '@/types/live/actions'

const newReason = (kind: ModReasonKind): ModSavedReason => ({
  id: `r-${crypto.randomUUID().slice(0, 8)}`,
  kind,
  name: '',
  text: '',
  isFavorite: false,
})

/**
 * Draft of the saved reasons, kept on save
 * @return {Object} - Draft and gestures
 */

export const useReasonsDraft = () => {
  const { preferences, preview } = useModPreferences()
  const [draft, setDraft] = useState(preferences.savedReasons)

  const change = (next: ModSavedReason[]) => {
    setDraft(next)
    preview({ savedReasons: next })
  }

  return {
    draft,
    isFull: draft.length >= REASON_LIMITS.maxTotal,
    hasFavoriteRoom:
      draft.filter((reason) => reason.isFavorite).length < REASON_LIMITS.maxFavorites,
    patch: (id: string, values: Partial<ModSavedReason>) =>
      change(draft.map((entry) => (entry.id === id ? { ...entry, ...values } : entry))),
    move: (from: string, to: string) => change(moveById(draft, from, to)),
    // Returns the fresh key
    add: (kind: ModReasonKind): string => {
      const fresh = newReason(kind)
      change([...draft, fresh])

      return fresh.id
    },
    remove: (id: string) => change(draft.filter((entry) => entry.id !== id)),
  }
}
