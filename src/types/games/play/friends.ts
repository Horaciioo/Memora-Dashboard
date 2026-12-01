/**
 * Someone met in the friends
 * @typedef {Object} PlayPerson
 */

export interface PlayPerson {
  id: string
  name: string
  avatarUrl: string | null
}

/**
 * Friend since their day
 * @typedef {Object} PlayFriendView
 */

export interface PlayFriendView extends PlayPerson {
  lastSeenAt: string | null
  since: string
}

/**
 * Request waiting for an answer
 * @typedef {Object} PlayFriendRequestView
 */

export interface PlayFriendRequestView extends PlayPerson {
  requestId: string
  createdAt: string
}

/**
 * Friends
 * @typedef {Object} PlayFriendsState
 */

export interface PlayFriendsState {
  friends: PlayFriendView[]
  incoming: PlayFriendRequestView[]
  outgoing: PlayFriendRequestView[]
}

/**
 * Tie between the viewer & another player
 * @typedef {'self' | 'none' | 'friend' | 'incoming' | 'outgoing'} PlayRelation
 */

export type PlayRelation = 'self' | 'none' | 'friend' | 'incoming' | 'outgoing'

/**
 * Player found by name
 * @typedef {Object} PlayFriendFound
 */

export interface PlayFriendFound extends PlayPerson {
  relation: PlayRelation
  requestId: string | null
}
