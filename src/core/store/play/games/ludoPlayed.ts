'use client'

import { create } from 'zustand'

/**
 * How far screen played Ludo
 * @typedef {Object} LudoPlayedStore
 * @property {Record<string, number>} revs - Newest line played
 */

interface LudoPlayedStore {
  revs: Record<string, number>
  setPlayed: (sessionId: string, rev: number) => void
}

export const useLudoPlayedStore = create<LudoPlayedStore>()((set) => ({
  revs: {},
  setPlayed: (sessionId, rev) =>
    set((state) =>
      state.revs[sessionId] === rev ? state : { revs: { ...state.revs, [sessionId]: rev } }
    ),
}))
