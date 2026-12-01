import conversations from '@/configurations/system/conversations.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * Limits of kept conversations
 * @type {{ archiveHours: number, listed: number, maxTurns: number, maxBytes: number, textMaxLength: number, titleMaxLength: number, titleMinLength: number, saveDelayMs: number }}
 */

export const CONVERSATION_SETTINGS = {
  archiveHours: readInteger(conversations.archiveHours, {
    path: 'system/conversations.archiveHours',
    fallback: 6,
    min: 1,
  }),
  listed: readInteger(conversations.listed, {
    path: 'system/conversations.listed',
    fallback: 10,
    min: 1,
  }),
  maxTurns: readInteger(conversations.maxTurns, {
    path: 'system/conversations.maxTurns',
    fallback: 300,
    min: 1,
  }),
  maxBytes: readInteger(conversations.maxBytes, {
    path: 'system/conversations.maxBytes',
    fallback: 200000,
    min: 1,
  }),
  textMaxLength: readInteger(conversations.textMaxLength, {
    path: 'system/conversations.textMaxLength',
    fallback: 4000,
    min: 1,
  }),
  titleMaxLength: readInteger(conversations.titleMaxLength, {
    path: 'system/conversations.titleMaxLength',
    fallback: 60,
    min: 1,
  }),
  titleMinLength: readInteger(conversations.titleMinLength, {
    path: 'system/conversations.titleMinLength',
    fallback: 15,
    min: 1,
  }),
  saveDelayMs: readInteger(conversations.saveDelayMs, {
    path: 'system/conversations.saveDelayMs',
    fallback: 800,
    min: 1,
  }),
}

/**
 * Words of the history
 * @type {Record<string, string>}
 */

export const HISTORY_COPY = {
  title: 'Historique',
  fresh: 'Nouvelle conversation',
  archived: 'Archivée',
  closed: 'Cette conversation est archivée : elle se lit, mais ne s’écrit plus.',
  untitled: 'Conversation',
  empty: 'Aucune conversation pour le moment.',
  gone: 'Conversation introuvable',
  tooLong: 'Cette conversation est trop longue',
}
