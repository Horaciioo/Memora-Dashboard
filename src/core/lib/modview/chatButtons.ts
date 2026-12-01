import {
  CHAT_BUTTON_ICONS,
  CHAT_BUTTON_LIMITS,
  CHAT_BUTTON_LOOKS,
  CHAT_BUTTON_VARIABLES,
} from '@/declarations/modview/settings/chatButtons'
import type { ChatButtonVariable } from '@/declarations/modview/settings/chatButtons'
import { CHAT_MODES } from '@/declarations/modview/registries'
import type { ChatModes } from '@/types/live/chat'
import type { ModChatButton } from '@/types/live/preferences'
import { normaliseHex } from '@/utils/format/visual/colour'

// Safe key of a button
const ID_PATTERN = /^[\w-]+$/

const readText = (value: unknown, max: number): string =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

// One untrusted entry
const readButton = (raw: unknown): ModChatButton | null => {
  if (!raw || typeof raw !== 'object') return null
  const source = raw as Record<string, unknown>
  const { id } = source
  const message = readText(source.message, CHAT_BUTTON_LIMITS.maxMessage)
  if (typeof id !== 'string' || id.length > CHAT_BUTTON_LIMITS.maxId) return null
  if (!ID_PATTERN.test(id) || !message) return null

  const icon = typeof source.icon === 'string' ? source.icon : ''

  return {
    id,
    message,
    look: CHAT_BUTTON_LOOKS.find((look) => look === source.look) ?? 'text',
    label: readText(source.label, CHAT_BUTTON_LIMITS.maxLabel),
    icon: Object.hasOwn(CHAT_BUTTON_ICONS, icon) ? icon : 'chat',
    colour: typeof source.colour === 'string' ? normaliseHex(source.colour) : null,
    showWhen: CHAT_MODES.keys.find((mode) => mode === source.showWhen) ?? 'always',
  }
}

/**
 * Keep the usable buttons
 * @param {unknown} raw - Untrusted list
 * @return {ModChatButton[] | null} - Buttons or null
 */

export const sanitizeChatButtons = (raw: unknown): ModChatButton[] | null => {
  if (!Array.isArray(raw)) return null
  const buttons = raw.map(readButton).filter((button) => button !== null)
  const unique = new Map(buttons.map((button) => [button.id, button]))

  return [...unique.values()].slice(0, CHAT_BUTTON_LIMITS.maxPerList)
}

/**
 * Buttons the current modes show
 * @param {ModChatButton[]} buttons - Every button
 * @param {ChatModes} modes - Chat modes
 * @return {ModChatButton[]} - Shown ones
 */

export const shownChatButtons = (buttons: ModChatButton[], modes: ChatModes): ModChatButton[] =>
  buttons.filter(({ message, showWhen }) => {
    if (!message.trim()) return false
    if (showWhen === 'always') return true

    return showWhen === 'slow' ? modes.slowSeconds !== null : modes[showWhen]
  })

/**
 * Replace the variables of a message
 * @param {string} message - Button message
 * @param {Record<ChatButtonVariable, string | null>} values - Known values
 * @return {string | null} - Line, null when a value lacks
 */

export const fillChatButton = (
  message: string,
  values: Record<ChatButtonVariable, string | null>
): string | null => {
  let line = message

  for (const [name, { token }] of Object.entries(CHAT_BUTTON_VARIABLES)) {
    if (!line.includes(token)) continue
    const value = values[name as ChatButtonVariable]
    if (value === null) return null
    line = line.replaceAll(token, () => value)
  }

  return line.slice(0, CHAT_BUTTON_LIMITS.maxMessage)
}
