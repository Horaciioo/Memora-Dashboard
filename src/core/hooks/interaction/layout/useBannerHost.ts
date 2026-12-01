'use client'

import { useSyncExternalStore } from 'react'

// Slot never changes once banner mounted
const subscribeNothing = () => () => undefined

/**
 * Page banner slot for client content
 * @param {string} hostId - Identifier of the slot
 * @return {HTMLElement | null} - Slot
 */

export const useBannerHost = (hostId: string): HTMLElement | null =>
  useSyncExternalStore(
    subscribeNothing,
    () => document.getElementById(hostId),
    () => null
  )
