'use client'

import { useCallback, useEffect, useState } from 'react'

import { useMutation } from '@/core/hooks/data/system/useMutation'
import { apiGet, apiPost } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { listenRealtime } from '@/core/lib/realtime/socket'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'
import { DIRECTIVE_EVENTS } from '@/declarations/lives/directives'
import { LIVE_TOPICS } from '@/declarations/lives/topics'
import { REALTIME_EVENTS } from '@/declarations/system/infrastructure/realtime'
import type { LiveDirective } from '@/types/live/directives'
import { SECOND_MS } from '@/utils/constants/time'

/**
 * Directives of a live & bubble
 * @typedef {Object} LiveDirectivesState
 * @property {LiveDirective[]} directives - Every directive
 * @property {LiveDirective[]} bubble - New ones shown
 * @property {boolean} isSending - Directive in flight
 * @property {() => void} dismiss - Close the bubble
 * @property {(body: string) => Promise<boolean>} add - Give a directive
 */

export interface LiveDirectivesState {
  directives: LiveDirective[]
  bubble: LiveDirective[]
  isSending: boolean
  dismiss: () => void
  add: (body: string) => Promise<boolean>
}

// List without doubles
const merge = (known: LiveDirective[], incoming: LiveDirective[]): LiveDirective[] => {
  const byId = new Map([...known, ...incoming].map((entry) => [entry.id, entry]))

  return [...byId.values()].sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

/**
 * Directives of one live
 * @param {string} liveId - Live
 * @param {boolean} isOpen - Panel open
 * @return {LiveDirectivesState} - State & gestures
 */

export const useLiveDirectives = (liveId: string, isOpen: boolean): LiveDirectivesState => {
  const [directives, setDirectives] = useState<LiveDirective[]>([])
  const [bubble, setBubble] = useState<LiveDirective[]>([])
  const [wasOpen, setWasOpen] = useState(isOpen)
  const { isSaving, run } = useMutation()

  // Opening reads everything
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen)
    if (isOpen) setBubble([])
  }

  useEffect(() => {
    const load = () =>
      apiGet<LiveDirective[]>(API_ROUTES.liveDirectives(liveId))
        .then((list) => setDirectives((known) => merge(known, list)))
        .catch(() => null)
    void load()

    return listenRealtime(LIVE_TOPICS.team(liveId), (event, data) => {
      if (event === REALTIME_EVENTS.resync) return void load()
      const payload = (data ?? {}) as { type?: string; directive?: LiveDirective }
      if (payload.type !== DIRECTIVE_EVENTS.directive || !payload.directive) return
      const directive = payload.directive
      setDirectives((known) => merge(known, [directive]))
      setBubble((shown) => merge(shown, [directive]))
    })
  }, [liveId])

  // Bubble closes alone
  useEffect(() => {
    if (!bubble.length) return
    const timer = window.setTimeout(
      () => setBubble([]),
      LIVE_SETTINGS.directiveBubbleSeconds * SECOND_MS
    )

    return () => window.clearTimeout(timer)
  }, [bubble])

  const add = useCallback(
    async (body: string) => {
      const stored = await run(() =>
        apiPost<LiveDirective>(API_ROUTES.liveDirectives(liveId), { body })
      )
      if (stored) setDirectives((known) => merge(known, [stored]))

      return stored !== null
    },
    [liveId, run]
  )

  return { directives, bubble, isSending: isSaving, dismiss: () => setBubble([]), add }
}
