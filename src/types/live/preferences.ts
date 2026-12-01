import type { ModActionConfig, ModSavedReason, ModLastReasons } from '@/types/live/actions'
import type { ChatModeName } from '@/types/live/chat'

/**
 * Choices a moderator keeps from one live to the next
 * @typedef {Object} ModPreferences
 * @property {boolean} timestamps - Hour before each line
 * @property {boolean} badges - Badges before each name
 * @property {boolean} deleted - Text of removed lines kept
 * @property {boolean} firstMessages - First lines framed
 * @property {boolean} mergeHistory - Messages and sanctions in one list
 * @property {boolean} colouredNames - Names in their own colour
 * @property {'hover' | 'alt'} pauseMode - What stands the chat still
 * @property {'left' | 'hover' | 'right' | 'card'} toolsPosition - Where the gestures of a line show
 * @property {string[]} repeatWords - Words whose repeated lines are counted
 * @property {ModBadword[]} badwords - Personal words caught in the queue
 * @property {ModActionConfig[]} actions - Sanction buttons, in order
 * @property {boolean} confirmHarsh - Ban and long timeouts ask first
 * @property {boolean} hideBots - Lines of bots left out
 * @property {'small' | 'normal' | 'large'} textSize - Size of the chat text
 * @property {'compact' | 'normal' | 'airy'} density - Room around each line
 * @property {ModChatButton[]} chatButtons - Chat buttons shown everywhere
 * @property {ModChatButton[]} channelChatButtons - Chat buttons of this channel
 * @property {ModSavedReason[]} savedReasons - Sanction reasons kept
 * @property {ModLastReasons} lastReasons - Last reason sent per kind
 */

/**
 * Page of the phone Mod View
 * @typedef {'settings' | 'team' | 'live' | 'feed'} MobilePageKey
 */

export type MobilePageKey = 'settings' | 'team' | 'live' | 'feed'

export interface ModPreferences {
  timestamps: boolean
  badges: boolean
  deleted: boolean
  firstMessages: boolean
  mergeHistory: boolean
  colouredNames: boolean
  pauseMode: 'hover' | 'alt'
  toolsPosition: 'left' | 'hover' | 'right' | 'card'
  repeatWords: string[]
  badwords: ModBadword[]
  actions: ModActionConfig[]
  chatButtons: ModChatButton[]
  channelChatButtons: ModChatButton[]
  savedReasons: ModSavedReason[]
  lastReasons: ModLastReasons
  confirmHarsh: boolean
  hideBots: boolean
  textSize: 'small' | 'normal' | 'large'
  density: 'compact' | 'normal' | 'airy'
  // Stream above the chat on a phone
  showStream: boolean
  // Pages of the phone Mod View, left to right
  pageOrder: MobilePageKey[]
}

/**
 * One button above the chat box
 * @typedef {Object} ModChatButton
 * @property {string} id - Stable key
 * @property {'text' | 'icon'} look - Drawn as
 * @property {string} label - Button text or icon name
 * @property {string} icon - Glyph key
 * @property {string | null} colour - Hexadecimal, null for the ink
 * @property {string} message - Line sent
 * @property {'always' | ChatModeName} showWhen - Chat mode that shows it
 */

export interface ModChatButton {
  id: string
  look: 'text' | 'icon'
  label: string
  icon: string
  colour: string | null
  message: string
  showWhen: 'always' | ChatModeName
}

/**
 * One personal word caught in the queue
 * @typedef {Object} ModBadword
 * @property {string} term - Word or phrase
 * @property {string | null} colour - Hexadecimal, null for the danger tone
 * @property {boolean} isSuggested - Also proposes a sanction
 */

export interface ModBadword {
  term: string
  colour: string | null
  isSuggested: boolean
}

/**
 * Preferences kept on the server
 * @typedef {Object} StoredPreferences
 * @property {boolean} isStored - Moderator saved something
 * @property {Partial<ModPreferences>} values - Account values under channel ones
 */

export interface StoredPreferences {
  isStored: boolean
  values: Partial<ModPreferences>
}
