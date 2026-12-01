'use client'

import { create } from 'zustand'

/**
 * Stop & Go camera store
 * @typedef {Object} StopGoCameraStore
 * @property {number} recenterTick - Counter bumped on each ask
 * @property {() => void} recenter - Camera back to own car
 */

interface StopGoCameraStore {
  recenterTick: number
  recenter: () => void
}

export const useStopGoCameraStore = create<StopGoCameraStore>()((set) => ({
  recenterTick: 0,
  recenter: () => set((state) => ({ recenterTick: state.recenterTick + 1 })),
}))
