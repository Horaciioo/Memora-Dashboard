'use client'

import { create } from 'zustand'

import type { Recap } from '@/types/organisation/recap'

/**
 * Recap shared by the shell
 * @typedef {Object} RecapStore
 * @property {Recap | null} recap - Recap on the sheet
 * @property {boolean} isOpen - Deck shown
 * @property {boolean} isManual - Asked by hand
 * @property {boolean} isLoading - A recap is being fetched
 * @property {boolean} isDemoOffered - Dev build can show made-up recap
 * @property {string | null} lastSince - Start of the last window shown
 * @property {number} shownCount - Recaps put forward
 */

interface RecapStore {
  recap: Recap | null
  isOpen: boolean
  isManual: boolean
  isLoading: boolean
  isDemoOffered: boolean
  lastSince: string | null
  shownCount: number
  show: (recap: Recap, isManual?: boolean) => void
  refresh: (recap: Recap) => void
  hide: () => void
  setLoading: (isLoading: boolean) => void
  offerDemo: (isOffered: boolean) => void
}

export const useRecapStore = create<RecapStore>((set) => ({
  recap: null,
  isOpen: false,
  isManual: false,
  isLoading: false,
  isDemoOffered: false,
  lastSince: null,
  shownCount: 0,
  show: (recap, isManual = false) =>
    set(({ shownCount }) => ({
      recap,
      isOpen: true,
      isManual,
      lastSince: recap.since,
      shownCount: shownCount + 1,
    })),
  refresh: (recap) => set({ recap }),
  hide: () => set({ isOpen: false }),
  setLoading: (isLoading) => set({ isLoading }),
  offerDemo: (isDemoOffered) => set({ isDemoOffered }),
}))
