import type { PlayBotKindName, PlayGameName, PlayStatusName } from '@/utils/constants/games/play'

/**
 * Table card read by the hubs
 * @typedef {Object} PlayLobbyCard
 */

export interface PlayLobbyCard {
  id: string
  game: PlayGameName
  hostName: string | null
  hostAvatarUrl: string | null
  players: number
  faces: { id: string; name: string; avatarUrl: string | null }[]
  status: string
  maxPlayers: number
  gamesCount: number | null
  // Followed by the reader
  isFollowed?: boolean
  // Private game an admin watches unseen
  isOverseen?: boolean
}

/**
 * Member a player shared a game with
 * @typedef {Object} PlayRecentPlayer
 */

export interface PlayRecentPlayer {
  id: string
  name: string
  image: string | null
  playedAt: Date
}

/**
 * Game a member sits in
 * @typedef {Object} PlayPresence
 */

export interface PlayPresence {
  sessionId: string
  game: PlayGameName
  status: PlayStatusName
}

/**
 * What a member does in Play right now, read from the Play room
 * @typedef {Object} PlayPlaceState
 * @property {'playing' | 'watching'} state - Seated or watching
 * @property {string} sessionId - Game
 */

export interface PlayPlaceState {
  state: 'playing' | 'watching'
  sessionId: string
}

/**
 * Seated player, human or bot
 * @typedef {Object} PlayPlayer
 */

export interface PlayPlayer {
  accountId: string
  botKind: PlayBotKindName | null
}
