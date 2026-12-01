import type { ChatOptionName } from '@/declarations/modview/registries'

/**
 * Badge drawn before a chatter's name
 * @typedef {'broadcaster' | 'moderator' | 'vip' | 'bot' | 'subscriber'} ChatBadge
 */

export type ChatBadge = 'broadcaster' | 'moderator' | 'vip' | 'bot' | 'subscriber'

/**
 * Memora rank of a Twitch account
 * @typedef {'admin' | 'responsable' | 'moderator'} MemoraRank
 */

export type MemoraRank = 'admin' | 'responsable' | 'moderator'

/**
 * Who a chatter is to the team, for the name colour
 * @typedef {'creator' | MemoraRank | 'viewer'} ChatTier
 */

export type ChatTier = 'creator' | MemoraRank | 'viewer'

/**
 * One person of the chat
 * @typedef {Object} Chatter
 * @property {string} id - Platform user identifier
 * @property {string} login - Login
 * @property {string} name - Display name
 * @property {string | null} colour - Name colour picked on the platform
 * @property {ChatBadge[]} badges - Badges
 */

export interface Chatter {
  id: string
  login: string
  name: string
  colour: string | null
  badges: ChatBadge[]
}

/**
 * Piece of a message as the platform cut it
 * @typedef {Object} ChatFragment
 * @property {'text' | 'emote' | 'mention'} type - Nature
 * @property {string} text - Words as typed
 * @property {string} [emoteId] - Platform emote identifier
 * @property {boolean} [animated] - Emote moves
 */

export interface ChatFragment {
  type: 'text' | 'emote' | 'mention'
  text: string
  emoteId?: string
  animated?: boolean
}

/**
 * Line a message answers
 * @typedef {Object} ChatReply
 * @property {string} id - Parent message identifier
 * @property {string} threadId - First message of the thread
 * @property {string} authorName - Parent author
 * @property {string} text - Parent text
 */

export interface ChatReply {
  id: string
  threadId: string
  authorName: string
  text: string
}

/**
 * One chat message
 * @typedef {Object} ChatMessage
 */

export interface ChatMessage {
  id: string
  author: Chatter
  text: string
  sentAt: string
  // Text cut into words, emotes and mentions
  fragments?: ChatFragment[]
  // Line this one answers
  reply?: ChatReply
  // First message of this chatter on the channel
  isFirst?: boolean
  // Removed by a moderator
  deletedBy?: string | null
  // Words the automod would hold
  flagged?: string[]
  // Line a scene points at
  highlighted?: boolean
}

/**
 * One message held by the automod
 * @typedef {Object} HeldMessage
 */

export interface HeldMessage {
  id: string
  author: Chatter
  text: string
  flagged: string[]
  category: string
  // Platform key of the category
  categoryKey?: string
  at: string
}

/**
 * Message pinned at the top of the chat
 * @typedef {Object} PinnedMessage
 * @property {string} messageId - Message identifier
 * @property {Chatter} author - Who wrote it
 * @property {string} text - Message
 * @property {ChatFragment[]} fragments - Message cut into pieces
 * @property {string} pinnedBy - Who pinned it
 * @property {string | null} endsAt - ISO end, none when it stays until the stream ends
 */

export interface PinnedMessage {
  messageId: string
  author: Chatter
  text: string
  fragments: ChatFragment[]
  pinnedBy: string
  endsAt: string | null
}

/**
 * One Twitch emote a message may carry
 * @typedef {Object} TwitchEmote
 * @property {string} id - Emote identifier
 * @property {string} name - Word that writes it
 * @property {boolean} animated - Emote moves
 * @property {'subscriptions' | 'bitstier' | 'follower' | null} kind - What unlocks it, none for a free one
 * @property {boolean} isLocked - The member cannot use it
 */

export interface TwitchEmote {
  id: string
  name: string
  animated: boolean
  kind: 'subscriptions' | 'bitstier' | 'follower' | null
  isLocked: boolean
}

/**
 * Emotes offered in the chat box
 * @typedef {Object} LiveEmotes
 * @property {TwitchEmote[]} global - Emotes of Twitch itself
 * @property {TwitchEmote[]} channel - Emotes of the channel
 * @property {boolean} isVerified - What the member may use was checked
 */

export interface LiveEmotes {
  global: TwitchEmote[]
  channel: TwitchEmote[]
  isVerified: boolean
}

/**
 * Chat restrictions in force
 * @typedef {Object} ChatModes
 */

export interface ChatModes {
  shield: boolean
  subscribers: boolean
  followers: boolean
  emotes: boolean
  // Seconds between two messages
  slowSeconds: number | null
  // Minutes a follower must have followed, none while the mode is off
  followerMinutes?: number | null
}

/**
 * Toggleable chat mode
 * @typedef {keyof Omit<ChatModes, 'slowSeconds'> | 'slow'} ChatModeName
 */

export type ChatModeName = 'shield' | 'subscribers' | 'followers' | 'emotes' | 'slow'

/**
 * Chat menu a scene drives
 * @typedef {Object} ChatScript
 * @property {'modes' | 'options' | null} menu - Open menu
 * @property {Partial<Record<ChatOptionName, boolean>>} options - Forced options
 * @property {ChatOptionName | null} lit - Option being set
 */

export interface ChatScript {
  menu: 'modes' | 'options' | null
  options: Partial<Record<ChatOptionName, boolean>>
  lit: ChatOptionName | null
}
