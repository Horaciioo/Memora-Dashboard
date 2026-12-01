'use client'

import { usePanelReasons } from '@/composites/modview/reasons/PanelReasons'
import { useModPreferences } from '@/core/hooks/interaction/state/moderation/useModPreferences'
import { personalChoices } from '@/core/lib/modview/moderation/reasons'
import type { ModReasonKind } from '@/types/live/modview'

/**
 * Everything a sanction box offers
 * @param {ModReasonKind} kind - Sanction at hand
 * @return {Object} - Choices, last reason sent and its keeper
 */

export const useReasonChoices = (kind: ModReasonKind) => {
  const { preferences } = useModPreferences()
  const panel = usePanelReasons()
  const personal = personalChoices(preferences.savedReasons, kind)
  const all = [...personal, ...panel]
  const lastText = preferences.lastReasons[kind]
  const match = all.find((choice) => choice.text === lastText)

  return {
    all,
    panel,
    favorites: personal.filter((choice) => choice.isFavorite),
    // A typed reason is named by its own words
    last: lastText
      ? { text: lastText, name: match?.name ?? lastText, source: match?.source }
      : null,
  }
}

/**
 * Keeper of the last reason sent
 * @return {(kind: ModReasonKind, text: string) => void} - Keeper
 */

export const useRememberReason = () => {
  const { preferences, update } = useModPreferences()

  return (kind: ModReasonKind, text: string) =>
    update({ lastReasons: { ...preferences.lastReasons, [kind]: text } })
}
