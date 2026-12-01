import { CHAT_DEFAULT_COLOURS } from '@/declarations/modview/registries'
import type { Chatter } from '@/types/live/modview'
import { readableOnTheme } from '@/utils/format/visual/colour'

/**
 * Colour of a chatter's name: the one they picked, else the one Twitch gives from the login
 * @param {Chatter} chatter - Chatter
 * @return {string} - Readable CSS colour
 */

export const chatColour = (chatter: Chatter): string => {
  if (chatter.colour) return readableOnTheme(chatter.colour)

  // Same login, same colour, as on Twitch
  const sum = [...chatter.login].reduce((total, letter) => total + letter.charCodeAt(0), 0)

  return readableOnTheme(CHAT_DEFAULT_COLOURS[sum % CHAT_DEFAULT_COLOURS.length] ?? '#ffffff')
}
