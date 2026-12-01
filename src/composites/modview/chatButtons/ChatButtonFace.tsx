import type { CSSProperties } from 'react'

import { CHAT_BUTTON_COPY } from '@/declarations/modview/settings/chatButtons'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_CHAT_BUTTONS } from '@/declarations/ui/variants'
import type { ModChatButton } from '@/types/live/preferences'

/**
 * Name read aloud for a button
 * @param {ModChatButton} button - Button
 * @return {string} - Its name
 */

export const chatButtonName = ({ label, message }: ModChatButton): string =>
  label || message || CHAT_BUTTON_COPY.unnamed

export interface ChatButtonFaceProps {
  button: ModChatButton
  disabled?: boolean
  title?: string
  onPress?: () => void
}

/**
 * One chat button as the bar draws it
 * @param {ChatButtonFaceProps} props - Button and press handler
 * @return {JSX.Element}
 */

export const ChatButtonFace = ({ button, disabled, title, onPress }: ChatButtonFaceProps) => {
  const Icon = ICONS[button.icon as IconName]

  return (
    <button
      type="button"
      className={MODVIEW_CHAT_BUTTONS.button}
      style={button.colour ? ({ '--tone': button.colour } as CSSProperties) : undefined}
      disabled={disabled}
      title={title ?? button.message}
      aria-label={chatButtonName(button)}
      onClick={onPress}
    >
      {button.look === 'icon' ? (
        <Icon className={MODVIEW_CHAT_BUTTONS.icon} aria-hidden="true" />
      ) : (
        chatButtonName(button)
      )}
    </button>
  )
}
