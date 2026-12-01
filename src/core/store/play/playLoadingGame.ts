'use client'

import { create } from 'zustand'

import type { PlayGameName } from '@/utils/constants/games/play'

/**
 * Game next loading screen dresses
 * @typedef {Object} PlayLoadingGameStore
 * @property {PlayGameName | null} game - Game being opened
 * @property {(game: PlayGameName | null) => void} aim - Remember it before navigating
 */

interface PlayLoadingGameStore {
  game: PlayGameName | null
  aim: (game: PlayGameName | null) => void
}

export const usePlayLoadingGameStore = create<PlayLoadingGameStore>((set) => ({
  game: null,
  aim: (game) => set({ game }),
}))
