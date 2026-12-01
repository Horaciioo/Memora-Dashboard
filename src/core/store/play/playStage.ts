'use client'

import { create } from 'zustand'

import { MEDIA } from '@/declarations/ui/responsive'

/**
 * Play stage store
 * @typedef {Object} PlayStageStore
 * @property {boolean} isScreen - Browser screen taken
 * @property {boolean} isChatOpen - Chat shown over the table
 * @property {() => void} toggleScreen - Take or hand back browser screen
 * @property {() => void} toggleChat - Show or hide the chat
 * @property {(isScreen: boolean) => void} setScreen - Follow the browser
 * @property {() => void} enter - Room opens with chat on wide
 */

interface PlayStageStore {
  isScreen: boolean
  isChatOpen: boolean
  toggleScreen: () => void
  toggleChat: () => void
  setScreen: (isScreen: boolean) => void
  enter: () => void
}

export const usePlayStageStore = create<PlayStageStore>()((set) => ({
  isScreen: false,
  isChatOpen: false,
  toggleScreen: () => {
    if (document.fullscreenElement) return void document.exitFullscreen()
    void document.documentElement.requestFullscreen?.().catch(() => {})
  },
  toggleChat: () => set((state) => ({ isChatOpen: !state.isChatOpen })),
  setScreen: (isScreen) => set({ isScreen }),
  enter: () => set({ isChatOpen: window.matchMedia(MEDIA.lg).matches }),
}))
