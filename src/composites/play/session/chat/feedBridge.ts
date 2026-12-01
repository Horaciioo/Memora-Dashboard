'use client'

import { createContext } from 'react'

import type { PlayFace } from '@/types/games/play/face'
import type { PlayFeedLine } from '@/composites/play/session/chat/PlaySessionFeed'

/**
 * Game feed to chat box
 * @typedef {Object} PlayFeedSource
 */

export interface PlayFeedSource {
  feed: PlayFeedLine[]
  copy: Record<string, string>
  players: PlayFace[]
}

// Set by the chat box
export const PlayFeedBridge = createContext<((source: PlayFeedSource) => void) | null>(null)
