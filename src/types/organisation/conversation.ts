import type { AssistantTurn } from '@/core/hooks/data/system/useAssistantChat'

/**
 * Line as kept in history
 * @typedef {Object} StoredTurn
 */

export type StoredTurn = Omit<AssistantTurn, 'id' | 'proposal' | 'startAt' | 'isPast'>

/**
 * Conversation listed in history
 * @typedef {Object} ConversationSummary
 * @property {string} id - Record key
 * @property {string} title - First words
 * @property {string} updatedAt - Last line moment
 * @property {boolean} isArchived - Read only
 */

export interface ConversationSummary {
  id: string
  title: string
  updatedAt: string
  isArchived: boolean
}

/**
 * Conversation reopened
 * @typedef {Object} Conversation
 * @property {StoredTurn[]} turns - Lines kept
 */

export interface Conversation extends ConversationSummary {
  turns: StoredTurn[]
}
