'use client'

import { create } from 'zustand'

/**
 * Golf aim store
 * @typedef {Object} GolfAimStore
 * @property {number | null} power - Pull
 * @property {(power: number | null) => void} setPower - Set pull
 */

interface GolfAimStore {
  power: number | null
  setPower: (power: number | null) => void
}

export const useGolfAimStore = create<GolfAimStore>()((set) => ({
  power: null,
  setPower: (power) => set({ power }),
}))
