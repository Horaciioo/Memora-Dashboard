import { findRun } from '@/core/lib/assistant/language/intents'
import type { AssistantToken } from '@/core/lib/assistant/language/normalize'

/**
 * Something a sentence can be about
 * @typedef {Object} Nameable
 * @property {string} id - Stable identifier
 * @property {string[]} phrases - Folded words
 */

export interface Nameable {
  id: string
  phrases: readonly string[]
}

/**
 * Entries a sentence names
 * @param {AssistantToken[]} tokens - Sentence words
 * @param {Nameable[]} entries - Candidates
 * @return {{ entry: Nameable, score: number }[]} - Named entries
 */

export const rankNamed = <T extends Nameable>(
  tokens: AssistantToken[],
  entries: readonly T[]
): { entry: T; score: number }[] =>
  entries
    .map((entry) => ({
      entry,
      // One point per word of name
      score: Math.max(
        0,
        ...entry.phrases.map((phrase) => (findRun(tokens, phrase) ? phrase.split(' ').length : 0))
      ),
    }))
    .filter(({ score }) => score > 0)
    .sort((left, right) => right.score - left.score)
