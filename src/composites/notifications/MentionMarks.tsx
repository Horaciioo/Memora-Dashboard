'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { apiPost } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { useMentionMarksStore } from '@/core/store/mentionMarks'
import type { NotificationTargetName } from '@/declarations/notifications/targets'
import type { MentionMark } from '@/types/people/mentions'

export interface MentionMarksProps {
  target: NotificationTargetName
  targetId: string
}

/**
 * Mentions to open threads
 * @param {NotificationTargetName} target - Kind of record
 * @param {string} targetId - Record identifier
 * @return {null}
 */

export const MentionMarks = ({ target, targetId }: MentionMarksProps) => {
  const router = useRouter()
  const receive = useMentionMarksStore((state) => state.receive)

  useEffect(() => {
    let isLive = true

    // Opening record shows the viewer's name
    apiPost<MentionMark[]>(API_ROUTES.mentionsRead, { target, targetId })
      .then((marks) => {
        if (!isLive || marks.length === 0) return

        receive(marks)

        // Rail forgets badge once read
        router.refresh()
      })
      .catch(() => undefined)

    return () => {
      isLive = false
    }
  }, [target, targetId, receive, router])

  return null
}
