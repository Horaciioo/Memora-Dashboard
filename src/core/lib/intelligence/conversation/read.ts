import { invalidInput } from '@/core/lib/errors'
import { CONVERSATION_SETTINGS, HISTORY_COPY } from '@/declarations/intelligence/history'
import type { StoredTurn } from '@/types/organisation/conversation'

const { maxTurns, maxBytes, textMaxLength } = CONVERSATION_SETTINGS

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

// Links stay inside Memora
const isInside = (link: unknown): boolean =>
  link === undefined ||
  (isRecord(link) &&
    typeof link.label === 'string' &&
    typeof link.href === 'string' &&
    /^\/(?!\/)/.test(link.href))

const isTurn = (turn: unknown): boolean =>
  isRecord(turn) &&
  (turn.from === 'me' || turn.from === 'memora') &&
  typeof turn.text === 'string' &&
  turn.text.length <= textMaxLength &&
  (turn.topic === undefined || typeof turn.topic === 'string') &&
  (turn.items === undefined || Array.isArray(turn.items)) &&
  (turn.groups === undefined || Array.isArray(turn.groups)) &&
  isInside(turn.link)

// Only known keys are kept
const keptOf = ({ from, text, topic, link, items, groups, card, recap }: StoredTurn) => ({
  from,
  text,
  topic,
  link,
  items,
  groups,
  card,
  recap,
})

/**
 * Lines sent to be kept
 * @param {Record<string, unknown>} raw - Request body
 * @return {StoredTurn[]} - Checked lines
 */

export const readTurns = (raw: Record<string, unknown>): StoredTurn[] => {
  const { turns } = raw
  const isSound =
    Array.isArray(turns) &&
    turns.length > 0 &&
    turns.length <= maxTurns &&
    turns.every(isTurn) &&
    JSON.stringify(turns).length <= maxBytes

  if (!isSound) throw invalidInput([{ field: 'turns', message: HISTORY_COPY.tooLong }])

  return (turns as StoredTurn[]).map(keptOf)
}

/**
 * Title read from first words
 * @param {StoredTurn[]} turns - Lines kept
 * @return {string} - Short title
 */

export const titleOf = (turns: StoredTurn[]): string => {
  const first =
    turns.find((turn) => turn.from === 'me' && turn.text) ??
    turns.find((turn) => turn.topic) ??
    // Hellos make poor titles
    turns.find((turn) => turn.text.length >= CONVERSATION_SETTINGS.titleMinLength) ??
    turns.find((turn) => turn.text)
  const words = first?.topic || first?.text || HISTORY_COPY.untitled
  const max = CONVERSATION_SETTINGS.titleMaxLength

  return words.length > max ? `${words.slice(0, max - 1).trimEnd()}…` : words
}
