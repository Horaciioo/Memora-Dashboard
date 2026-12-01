import type { LivePlatformName } from '@/utils/constants/live/lives'
import type { MemberRoleName } from '@/utils/constants/access/hierarchy'
import type { FunctionKindName } from '@/utils/constants/organisation/workflow'
import type {
  ChatMessage,
  HeldMessage,
  ChatModes,
  Chatter,
  PinnedMessage,
  ChatScript,
  MemoraRank,
  ChatModeName,
} from '@/types/live/chat'
import type { ModAct, UnbanRequest } from '@/types/live/actions'
import type { LivePoll, LivePrediction } from '@/types/live/votes'

/**
 * Connection to the platform
 * @typedef {'connected' | 'connecting' | 'disconnected' | 'scripted'} ModViewConnection
 */

export type ModViewConnection = 'connected' | 'connecting' | 'disconnected' | 'scripted'

/**
 * Everything the Mod View draws
 * @typedef {Object} ModViewState
 */

export interface ModViewState {
  platform: LivePlatformName
  connection: ModViewConnection
  channel: {
    name: string
    avatar: string | null
    category: string | null
    categoryArt: string | null
    // Tags the streamer gave the live
    tags?: string[]
  }
  title: string
  embedUrl: string | null
  messages: ChatMessage[]
  acts: ModAct[]
  held: HeldMessage[]
  unbanRequests: UnbanRequest[]
  blockedTerms: string[]
  allowedTerms: string[]
  modes: ChatModes
  community: {
    broadcaster: Chatter[]
    moderators: Chatter[]
    vips: Chatter[]
    bots: Chatter[]
    viewers: Chatter[]
  }
  // Spectators watching now
  viewers?: number | null
  // Twitch stream start, ISO
  streamStartedAt?: string | null
  // Memora live start, ISO
  liveStartedAt?: string | null
  // Message pinned at the top of the chat
  pinned?: PinnedMessage | null
  // Poll above the chat
  poll?: LivePoll | null
  // Prediction above the chat
  prediction?: LivePrediction | null
  // Livecon level in force
  liveconLevel: number | null
  // Scene-driven chat menu
  chatScript?: ChatScript
  // Why the platform is out of reach
  notice?: string | null
  // Seen but not moderated from here
  readOnly?: boolean
  // Memora ranks by Twitch user identifier
  roster?: Record<string, MemoraRank>
  // Role and functions of the same accounts, for their glyphs
  emblems?: Record<string, SeatEmblem>
}

/**
 * Role and held functions of a linked member, what their glyphs are drawn from
 * @typedef {Object} SeatEmblem
 * @property {MemberRoleName} role - Hierarchy level
 * @property {{ kind: FunctionKindName, icon: string | null }[]} functions - Held functions, principal first
 */

export interface SeatEmblem {
  role: MemberRoleName
  functions: { kind: FunctionKindName; icon: string | null }[]
}

/**
 * Gesture the interface asks for
 * @typedef {Object} ModViewIntent
 */

export type ModViewIntent =
  | { kind: 'delete'; messageId: string; chatterId: string }
  | { kind: 'warn'; chatterId: string; reason: string; messageId?: string; deleteMessage?: boolean }
  | { kind: 'timeout'; chatterId: string; seconds: number; reason: string | null }
  | { kind: 'ban'; chatterId: string; reason: string | null }
  | { kind: 'unban'; chatterId: string }
  | { kind: 'automod'; heldId: string; approve: boolean }
  | { kind: 'unbanRequest'; requestId: string; approve: boolean }
  | { kind: 'mode'; mode: ChatModeName; enabled: boolean; seconds?: number }
  | { kind: 'term'; list: 'blocked' | 'allowed'; term: string; remove: boolean }
  | { kind: 'say'; text: string; replyToId?: string }
  | { kind: 'pin'; messageId: string; seconds?: number }
  | { kind: 'unpin'; messageId: string }
  | { kind: 'poll'; title: string; choices: string[]; seconds: number; points?: number }
  | { kind: 'pollEnd'; pollId: string; archive?: boolean }
  | { kind: 'prediction'; title: string; outcomes: string[]; seconds: number }
  | {
      kind: 'predictionEnd'
      predictionId: string
      status: 'LOCKED' | 'RESOLVED' | 'CANCELED'
      // Paid outcome, of a resolution only
      winnerId?: string
    }

/**
 * Window of the Mod View grid
 * @typedef {'stream' | 'modActions' | 'automod' | 'chat' | 'community' | 'inspect'} ModViewWindow
 */

export type ModViewWindow = 'stream' | 'modActions' | 'automod' | 'chat' | 'community' | 'inspect'

/**
 * Part a scene may light up
 * @typedef {ModViewWindow | 'title' | 'modes' | 'chatOptions' | 'broadcaster' | 'moderators' | 'vips'} ModViewTarget
 */

export type ModViewTarget =
  ModViewWindow | 'title' | 'modes' | 'chatOptions' | 'broadcaster' | 'moderators' | 'vips'

/**
 * What a gesture carries beyond itself
 * @typedef {Object} ActContext
 * @property {string} [offenseId] - Panel offence applied
 * @property {number} [rung] - Panel rung applied
 * @property {string} [onBehalfOfId] - Member followed in Focus mode
 * @property {string} [targetLogin] - Viewer login
 */

export interface ActContext {
  offenseId?: string
  rung?: number
  onBehalfOfId?: string
  targetLogin?: string
}

/**
 * Source feeding the Mod View
 * @typedef {Object} ModViewDriver
 * @property {ModViewState} state - Current state
 * @property {(intent: ModViewIntent, context?: ActContext) => Promise<boolean>} act - Carry out a gesture, false when refused
 * @property {ModViewTarget | null} spotlight - Part lit by a scene
 * @property {() => Promise<void>} [reload] - Resync the feed, live only
 */

export interface ModViewDriver {
  state: ModViewState
  act: (intent: ModViewIntent, context?: ActContext) => Promise<boolean>
  spotlight: ModViewTarget | null
  reload?: () => Promise<void>
}
