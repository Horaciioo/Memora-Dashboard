'use client'

import { useQuery } from '@tanstack/react-query'

import { apiGet } from '@/core/lib/api/client'
import { QUERY_KEYS } from '@/core/lib/api/keys'
import { API_ROUTES } from '@/core/lib/api/routes'
import type { BanDetail } from '@/types/live/actions'

/**
 * Account & ban of unban viewer
 * @param {string | null} liveId - Live
 * @param {string | null} chatterId - Viewer
 * @return {{ detail: BanDetail | null }} - Detail
 */

export const useBanDetail = (liveId: string | null, chatterId: string | null) => {
  const { data } = useQuery({
    queryKey: QUERY_KEYS.liveBan(liveId ?? '', chatterId ?? ''),
    queryFn: ({ signal }) =>
      apiGet<BanDetail>(API_ROUTES.liveBan(liveId ?? '', chatterId ?? ''), signal),
    enabled: liveId !== null && chatterId !== null,
    retry: false,
  })

  return { detail: data ?? null }
}
