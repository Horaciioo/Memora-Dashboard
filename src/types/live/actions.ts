import type { Chatter } from '@/types/live/chat'

/**
 * Kind of moderation act
 * @typedef {'delete' | 'warn' | 'timeout' | 'ban' | 'unban' | 'automodApprove' | 'automodDeny' | 'automodExpire' | 'termAdd' | 'termRemove' | 'mode' | 'unbanRequest' | 'role' | 'warnAck'} ModActKind
 */

export type ModActKind =
  | 'delete'
  | 'warn'
  | 'timeout'
  | 'ban'
  | 'unban'
  | 'automodApprove'
  | 'automodDeny'
  | 'automodExpire'
  | 'termAdd'
  | 'termRemove'
  | 'mode'
  | 'unbanRequest'
  | 'role'
  | 'warnAck'

/**
 * One line of the moderator actions window
 * @typedef {Object} ModAct
 */

export interface ModAct {
  id: string
  kind: ModActKind
  target: string | null
  moderator: string
  // Platform identifier of the moderator
  moderatorId?: string | null
  at: string
  // Platform identifier of the target
  targetId?: string | null
  durationSeconds?: number | null
  reason?: string | null
  // Message or term the act was about
  quote?: string | null
  // Still waiting on the platform
  pending?: boolean
}

/**
 * Colour of an act verb
 * @typedef {'danger' | 'caution' | 'success' | 'info'} ModActTone
 */

export type ModActTone = 'danger' | 'caution' | 'success' | 'info'

/**
 * One request to be unbanned
 * @typedef {Object} UnbanRequest
 */

export interface UnbanRequest {
  id: string
  author: Chatter
  text: string
  at: string
}

/**
 * Sanctions that ask a reason
 * @typedef {'warn' | 'timeout' | 'ban'} ModReasonKind
 */

export type ModReasonKind = Extract<ModActionKind, 'warn' | 'timeout' | 'ban'>

/**
 * One reason kept in advance
 * @typedef {Object} ModSavedReason
 * @property {string} id - Stable key
 * @property {ModReasonKind} kind - Sanction it serves
 * @property {string} name - Short title
 * @property {string} text - Reason sent
 * @property {boolean} isFavorite - One click away
 */

export interface ModSavedReason {
  id: string
  kind: ModReasonKind
  name: string
  text: string
  isFavorite: boolean
}

export type ModLastReasons = Partial<Record<ModReasonKind, string>>

/**
 * One reason offered in the sanction box
 * @typedef {Object} ModReasonChoice
 * @property {string} id - Stable key
 * @property {'personal' | 'panel'} source - Where it comes from
 * @property {string} name - Short title
 * @property {string} text - Reason sent
 * @property {boolean} isFavorite - Pinned by the moderator
 */

export interface ModReasonChoice {
  id: string
  source: 'personal' | 'panel'
  name: string
  text: string
  isFavorite: boolean
}

/**
 * Kind of a custom action
 * @typedef {'timeout' | 'ban' | 'unban' | 'delete' | 'warn' | 'purge'} ModActionKind
 */

export type ModActionKind = 'timeout' | 'ban' | 'unban' | 'delete' | 'warn' | 'purge'

/**
 * One custom sanction button
 * @typedef {Object} ModActionConfig
 * @property {string} id - Stable key
 * @property {ModActionKind} kind - What it does
 * @property {number | null} seconds - Timeout length
 * @property {string | null} reason - Reason filled in advance
 * @property {string} icon - Glyph key
 * @property {'icon' | 'length' | 'full'} look - What the button shows
 * @property {string | null} colour - Hexadecimal, null for the kind tone
 * @property {boolean} isOn - Shown or set aside
 */

export interface ModActionConfig {
  id: string
  kind: ModActionKind
  seconds: number | null
  reason: string | null
  icon: string
  look: 'icon' | 'length' | 'full'
  colour: string | null
  isOn: boolean
}

/**
 * What Twitch says of a banned viewer
 * @typedef {Object} BanDetail
 * @property {string | null} avatar - Profile picture address
 * @property {string | null} banner - Channel banner address
 * @property {string | null} accountCreatedAt - ISO moment the account was made
 * @property {string | null} bannedBy - Moderator who banned
 * @property {string | null} bannedAt - ISO moment of the ban
 * @property {string | null} reason - Reason given
 */

export interface BanDetail {
  avatar: string | null
  banner: string | null
  accountCreatedAt: string | null
  bannedBy: string | null
  bannedAt: string | null
  reason: string | null
}
