import type { PlayBotKindName } from '@/utils/constants/games/play'
import type { Prisma } from '@prisma/client'

/**
 * Move a bot plans
 * @typedef {Object} PlayBotMove
 * @property {string} key - Board state it answers
 * @property {Record<string, unknown> | (() => Promise<Record<string, unknown>>)} raw - Action body
 * @property {Date} at - When to play
 */

export interface PlayBotMove {
  key: string
  // Costly bodies computed when played
  raw: Record<string, unknown> | (() => Promise<Record<string, unknown>>)
  at: Date
}

/**
 * What a bot decides from
 * @typedef {Object} PlayBotTurn
 */

export interface PlayBotTurn {
  botId: string
  level: PlayBotKindName
  settings: Prisma.JsonValue
  // Its own engine view, nothing more
  view: unknown
  now: Date
}

/**
 * Bot strategy of one game
 * @typedef {Object} PlayBotStrategy
 */

export interface PlayBotStrategy {
  decide: (turn: PlayBotTurn) => Promise<PlayBotMove | null>
}
