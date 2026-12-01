'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import type { AssistantChat } from '@/core/hooks/data/system/useAssistantChat'
import { ApiClientError, apiGet, apiPut } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { timeBeforeArchive } from '@/core/lib/intelligence/conversation/archive'
import { CONVERSATION_SETTINGS } from '@/declarations/intelligence/history'
import type {
  Conversation,
  ConversationSummary,
  StoredTurn,
} from '@/types/organisation/conversation'
import { ErrorCodes } from '@/utils/constants/platform/errors'

/**
 * Kept conversations of the page
 * @typedef {Object} ConversationHistory
 * @property {string} id - Conversation on screen
 * @property {ConversationSummary[]} entries - Latest ones
 * @property {boolean} isArchived - Read only
 * @property {(id: string) => void} open - Reads one back
 * @property {() => void} fresh - Starts another
 */

export interface ConversationHistory {
  id: string
  entries: ConversationSummary[]
  isArchived: boolean
  open: (id: string) => void
  fresh: () => void
}

/**
 * Saves & reopens conversations
 * @param {AssistantChat} chat - Conversation on screen
 * @return {ConversationHistory} - History
 */

export const useConversationHistory = (chat: AssistantChat): ConversationHistory => {
  const [id, setId] = useState(() => crypto.randomUUID())
  const [entries, setEntries] = useState<ConversationSummary[]>([])
  // Last line moment once kept
  const [stamp, setStamp] = useState<number | null>(null)
  const [isArchived, setArchived] = useState(false)
  // Lines already on record
  const kept = useRef(0)
  const waiting = useRef<(() => void) | null>(null)
  const timer = useRef<number>(0)

  const reload = useCallback(
    () =>
      void apiGet<ConversationSummary[]>(API_ROUTES.conversations)
        .then(setEntries)
        .catch(() => undefined),
    []
  )

  useEffect(reload, [reload])

  // Archives while still on screen
  useEffect(() => {
    if (stamp === null) return

    const close = window.setTimeout(() => {
      setArchived(true)
      reload()
    }, timeBeforeArchive(stamp))

    return () => window.clearTimeout(close)
  }, [stamp, reload])

  const flush = useCallback(() => {
    window.clearTimeout(timer.current)
    waiting.current?.()
    waiting.current = null
  }, [])

  // Leaving page keeps last lines
  useEffect(() => flush, [flush])

  const { turns } = chat

  useEffect(() => {
    if (isArchived || turns.length <= kept.current) return

    const lines: StoredTurn[] = turns.map(
      ({ from, text, topic, link, items, groups, card, recap }) => ({
        from,
        text,
        topic,
        link,
        items,
        groups,
        card,
        recap,
      })
    )
    window.clearTimeout(timer.current)
    waiting.current = () => {
      kept.current = lines.length
      void apiPut<ConversationSummary>(API_ROUTES.conversation(id), { turns: lines })
        .then((saved) => {
          setStamp(Date.parse(saved.updatedAt))
          reload()
        })
        .catch((error: unknown) => {
          if (error instanceof ApiClientError && error.code === ErrorCodes.ResourceConflict)
            setArchived(true)
        })
    }
    timer.current = window.setTimeout(flush, CONVERSATION_SETTINGS.saveDelayMs)
  }, [turns, id, isArchived, flush, reload])

  const fresh = () => {
    flush()
    kept.current = 0
    setId(crypto.randomUUID())
    setStamp(null)
    setArchived(false)
    chat.reset()
  }

  const open = (next: string) => {
    if (next === id) return

    flush()
    void apiGet<Conversation>(API_ROUTES.conversation(next))
      .then((talk) => {
        kept.current = talk.turns.length
        setId(talk.id)
        setStamp(talk.isArchived ? null : Date.parse(talk.updatedAt))
        setArchived(talk.isArchived)
        chat.restore(talk.turns)
      })
      .catch(reload)
  }

  return { id, entries, isArchived, open, fresh }
}
