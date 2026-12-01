import emojis from '@/configurations/system/emojis.json'
import { readInteger, readStringList } from '@/declarations/configurations/readers'

/**
 * Glyphs offered by the emoji picker
 * @type {{ maxLength: number, searchMax: number, suggestions: string[] }}
 */

export const EMOJI_SETTINGS = {
  maxLength: readInteger(emojis.maxLength, {
    path: 'system/emojis.maxLength',
    fallback: 4,
    min: 1,
  }),
  searchMax: readInteger(emojis.searchMax, {
    path: 'system/emojis.searchMax',
    fallback: 120,
    min: 1,
  }),
  suggestions: readStringList(emojis.suggestions, {
    path: 'system/emojis.suggestions',
    fallback: [],
  }),
}
