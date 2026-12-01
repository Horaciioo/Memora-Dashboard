'use client'

import { useState } from 'react'

import { useModPreferences } from '@/core/hooks/interaction/state/moderation/useModPreferences'
import { moveById } from '@/core/lib/modview/view/order'
import { CHAT_BUTTON_LIMITS } from '@/declarations/modview/settings/chatButtons'
import type { ModChatButton } from '@/types/live/preferences'

export type ChatButtonList = 'chatButtons' | 'channelChatButtons'

const newButton = (): ModChatButton => ({
  id: `b-${crypto.randomUUID().slice(0, 8)}`,
  look: 'text',
  label: '',
  icon: 'chat',
  colour: null,
  message: '',
  showWhen: 'always',
})

/**
 * Draft of one list, shown live above the chat until saved
 * @param {ChatButtonList} list - Preference name
 * @return {Object} - Draft and gestures
 */

export const useChatButtonsDraft = (list: ChatButtonList) => {
  const { preferences, preview } = useModPreferences()
  const [draft, setDraft] = useState(preferences[list])

  const change = (next: ModChatButton[]) => {
    setDraft(next)
    preview({ [list]: next })
  }

  return {
    draft,
    isFull: draft.length >= CHAT_BUTTON_LIMITS.maxPerList,
    patch: (id: string, values: Partial<ModChatButton>) =>
      change(draft.map((entry) => (entry.id === id ? { ...entry, ...values } : entry))),
    move: (from: string, to: string) => change(moveById(draft, from, to)),
    // Returns the fresh key
    add: (): string => {
      const fresh = newButton()
      change([...draft, fresh])

      return fresh.id
    },
    remove: (id: string) => change(draft.filter((entry) => entry.id !== id)),
  }
}
