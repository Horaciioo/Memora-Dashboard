'use client'

import { useCallback } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import { apiGet, apiPatch } from '@/core/lib/api/client'
import { QUERY_KEYS } from '@/core/lib/api/keys'
import { API_ROUTES } from '@/core/lib/api/routes'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'
import { useMutation } from '@/core/hooks/data/system/useMutation'
import type { LiveRoster } from '@/types/live/lives'
import type { AttendanceStatusName } from '@/utils/constants/organisation/workflow'
import { SECOND_MS } from '@/utils/constants/time'

/**
 * Roll-call state & its one move
 * @typedef {Object} LiveRosterState
 * @property {LiveRoster | null} roster - Roll-call
 * @property {boolean} isSaving - Move in flight
 * @property {(accountId: string, status: AttendanceStatusName) => Promise<boolean>} move - Move a member
 */

export interface LiveRosterState {
  roster: LiveRoster | null
  isSaving: boolean
  move: (accountId: string, status: AttendanceStatusName) => Promise<boolean>
}

/**
 * Drive the roll-call of one live
 * @param {string} liveId - Live identifier
 * @param {boolean} [isLive] - Poll who is connected
 * @param {boolean} [withLeadership] - Mod View lists Responsables too
 * @return {LiveRosterState} - State & move
 */

export const useLiveRoster = (
  liveId: string,
  isLive = false,
  withLeadership = false
): LiveRosterState => {
  const client = useQueryClient()
  const key = withLeadership
    ? QUERY_KEYS.liveRosterWithLeadership(liveId)
    : QUERY_KEYS.liveRoster(liveId)
  const path = withLeadership
    ? API_ROUTES.liveRosterWithLeadership(liveId)
    : API_ROUTES.liveRoster(liveId)
  const { data } = useQuery({
    queryKey: key,
    queryFn: ({ signal }) => apiGet<LiveRoster>(path, signal),
    refetchInterval: isLive ? LIVE_SETTINGS.focusPollSeconds * SECOND_MS : false,
  })
  const { isSaving, run } = useMutation()

  const move = useCallback(
    async (accountId: string, status: AttendanceStatusName) => {
      // The column changes at once
      const previous = client.getQueryData<LiveRoster>(key)
      if (previous) {
        client.setQueryData<LiveRoster>(key, {
          ...previous,
          people: previous.people.map((person) =>
            person.id === accountId ? { ...person, status } : person
          ),
        })
      }

      const next = await run(() =>
        apiPatch<LiveRoster>(path, { accountId, status })
      )
      client.setQueryData<LiveRoster | undefined>(key, next ?? previous)

      return next !== null
    },
    [client, key, path, run]
  )

  return { roster: data ?? null, isSaving, move }
}
