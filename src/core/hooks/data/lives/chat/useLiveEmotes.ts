'use client'

import { useQuery } from '@tanstack/react-query'

import { apiGet } from '@/core/lib/api/client'
import { QUERY_KEYS } from '@/core/lib/api/keys'
import { API_ROUTES } from '@/core/lib/api/routes'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'
import type { LiveEmotes } from '@/types/live/chat'
import { SECOND_MS } from '@/utils/constants/time'

/**
 * Twitch & live channel emotes
 * @param {string | null} liveId - Live
 * @return {{ emotes: LiveEmotes | null }} - Emotes
 */

export const useLiveEmotes = (liveId: string | null) => {
  const { data } = useQuery({
    queryKey: QUERY_KEYS.liveEmotes(liveId ?? ''),
    queryFn: ({ signal }) => apiGet<LiveEmotes>(API_ROUTES.liveEmotes(liveId ?? ''), signal),
    enabled: liveId !== null,
    // Kept while server keeps
    staleTime: LIVE_SETTINGS.emoteCacheSeconds * SECOND_MS,
    retry: false,
  })

  return { emotes: data ?? null }
}
