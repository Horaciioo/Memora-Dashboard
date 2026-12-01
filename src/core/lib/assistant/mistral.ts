import { MISTRAL_SETTINGS } from '@/declarations/assistant/mistral'

// Personal values that never leave
const PRIVATE: readonly [RegExp, string][] = [
  [/\S+@\S+\.\S+/g, '[adresse]'],
  [/https?:\/\/\S+/gi, '[lien]'],
  [/\+?\d(?:[\s.-]?\d){7,}/g, '[numéro]'],
]

/**
 * Mask personal values
 * @param {string} text - Typed sentence
 * @return {string} - Masked sentence
 */

export const redact = (text: string): string =>
  PRIVATE.reduce((masked, [pattern, mark]) => masked.replace(pattern, mark), text)

// Markdown & banned marks removed
const plain = (line: string): string =>
  line
    .replace(/^\s*(?:[-*•#>]+|\d+[.)])\s+/, '')
    .replace(/[*_`]{1,3}/g, '')
    .replace(/\s*[—–]\s*/g, ', ')
    .trim()

/**
 * Turn a model answer into spoken lines
 * @param {string} content - Raw answer
 * @return {string[]} - Bounded lines
 */

export const spokenLines = (content: string): string[] =>
  content
    .split('\n')
    .map(plain)
    .filter(Boolean)
    .slice(0, MISTRAL_SETTINGS.maxLines)
    .map((line) =>
      line.length > MISTRAL_SETTINGS.lineMaxLength
        ? `${line.slice(0, MISTRAL_SETTINGS.lineMaxLength - 1).trimEnd()}…`
        : line
    )
