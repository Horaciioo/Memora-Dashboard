/**
 * Person shown as a face
 * @typedef {Object} PlayFace
 */

export interface PlayFace {
  id: string
  name: string
  avatarUrl: string | null
  // Seat colour key
  color?: string
  isHost?: boolean
  isBot?: boolean
  // No socket for a while
  isAway?: boolean
}
