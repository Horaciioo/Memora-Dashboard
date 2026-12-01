import { CHAT_DEFAULT_COLOURS } from '@/declarations/modview/registries'
import type { Chatter } from '@/types/live/chat'
import { readableOnTheme } from '@/utils/format/visual/colour'

/**
 * Colour of a chatter name
 * @param {Chatter} chatter - Chatter
 * @return {string} - Readable CSS colour
 */

export const chatColour = (chatter: Chatter): string => {
  if (chatter.colour) return readableOnTheme(chatter.colour)

  // Same login
  const sum = [...chatter.login].reduce((total, letter) => total + letter.charCodeAt(0), 0)

  return readableOnTheme(CHAT_DEFAULT_COLOURS[sum % CHAT_DEFAULT_COLOURS.length] ?? '#ffffff')
}
