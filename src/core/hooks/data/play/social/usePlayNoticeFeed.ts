'use client'

import { useEffect, useRef } from 'react'

import { apiGet } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { playSound } from '@/core/lib/play/visuals/sounds'
import { listenRealtime } from '@/core/lib/realtime/socket'
import { usePlayNoticeStore } from '@/core/store/play/playNotices'
import { usePlaySoundStore } from '@/core/store/play/playSound'
import { PLAY_INVITE_SETTINGS, PLAY_INVITE_SOUND } from '@/declarations/play/social/invites'
import { PLAY_TOPICS } from '@/declarations/play/progress/topics'
import type { PlayNoticeView } from '@/types/games/play/notices'
import { SECOND_MS } from '@/utils/constants/time'

/**
 * Keep the member's invitations fresh: pushed by the socket, a slow poll and a read on focus
 * @return {void}
 */

export const usePlayNoticeFeed = (): void => {
  // Invitations already heard, none before the first read
  const known = useRef<Set<string> | null>(null)

  useEffect(() => {
    let isAlive = true
    // Reads crossing on the wire, only the latest lands
    let asked = 0
    const read = async () => {
      const turn = (asked += 1)
      const invites = await apiGet<PlayNoticeView[]>(API_ROUTES.playNotices).catch(() => null)
      if (!invites || !isAlive || turn !== asked) return

      // Chime for an invitation landing now
      const heard = known.current
      known.current = new Set(invites.map((invite) => invite.id))
      const { isMuted, master } = usePlaySoundStore.getState()
      if (heard && !isMuted && invites.some((invite) => !heard.has(invite.id))) {
        playSound(
          PLAY_INVITE_SOUND.path,
          master * PLAY_INVITE_SOUND.level,
          PLAY_INVITE_SOUND.lowpass
        )
      }
      usePlayNoticeStore.getState().receive(invites)
    }
    const onRead = () => void read()
    // Every signal of the topic, the catch up after a drop included
    const stop = listenRealtime(PLAY_TOPICS.notices, onRead)
    onRead()
    // A hidden tab skips the poll, focus catches up
    const timer = window.setInterval(() => {
      if (!document.hidden) onRead()
    }, PLAY_INVITE_SETTINGS.pollSeconds * SECOND_MS)
    window.addEventListener('focus', onRead)

    return () => {
      isAlive = false
      stop()
      window.clearInterval(timer)
      window.removeEventListener('focus', onRead)
    }
  }, [])
}
