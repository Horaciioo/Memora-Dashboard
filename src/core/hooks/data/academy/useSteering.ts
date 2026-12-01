'use client'

import { useRouter } from 'next/navigation'
import { useCallback } from 'react'

import { apiPost } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { useMutation } from '@/core/hooks/data/system/useMutation'
import { STEERING_CARDS, STEERING_COPY } from '@/declarations/academy/steering'
import { useNotifications } from '@/managers/infrastructure/Network/NotificationsManager'

/**
 * Admin gestures on one promotion
 * @typedef {Object} SteeringActions
 * @property {boolean} isSaving - Gesture in flight
 * @property {(action: string) => Promise<boolean>} steer - Run a whole promotion gesture
 */

export interface SteeringActions {
  isSaving: boolean
  steer: (action: string) => Promise<boolean>
}

/**
 * Promotion gestures of the admin tab
 * @param {string} sessionId - Promotion identifier
 * @return {SteeringActions} - Gestures
 */

export const useSteering = (sessionId: string): SteeringActions => {
  const router = useRouter()
  const { notify } = useNotifications()
  const { isSaving, run } = useMutation()

  const steer = useCallback(
    async (action: string) => {
      const done = await run(() =>
        apiPost<{ count: number }>(API_ROUTES.sessionSteer(sessionId), { action })
      )
      if (!done) return false

      const card = STEERING_CARDS.find((entry) => entry.key === action)
      if (card) notify({ tone: 'success', title: card.done(done.count) })
      router.refresh()

      return true
    },
    [run, notify, router, sessionId]
  )

  return { isSaving, steer }
}

/**
 * Place junior on moment
 * @return {{ isSaving: boolean, place: (juniorId: string, milestone: string) => Promise<boolean> }} - Gesture
 */

export const usePlacement = () => {
  const router = useRouter()
  const { isSaving, run } = useMutation()

  const place = useCallback(
    async (juniorId: string, milestone: string) => {
      const done = await run(
        () => apiPost(API_ROUTES.juniorParkour(juniorId), { action: 'place', milestone }),
        STEERING_COPY.placed
      )
      if (done !== null) router.refresh()

      return done !== null
    },
    [run, router]
  )

  return { isSaving, place }
}
