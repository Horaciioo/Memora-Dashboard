'use client'

import { useState } from 'react'

import { ChatButtonFace } from '@/composites/modview/chatButtons/ChatButtonFace'
import type { GateCheck } from '@/composites/modview/types'
import { useModPreferences } from '@/core/hooks/interaction/state/moderation/useModPreferences'
import { fillChatButton, shownChatButtons } from '@/core/lib/modview/chatButtons'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'
import {
  CHAT_BUTTON_COPY,
  CHAT_BUTTON_VARIABLES,
} from '@/declarations/modview/settings/chatButtons'
import type { ChatButtonVariable } from '@/declarations/modview/settings/chatButtons'
import { MODVIEW_CHAT_BUTTONS } from '@/declarations/ui/variants'
import type { ChatModes } from '@/types/live/chat'

// Why a variable stays empty
const lackingReason = (message: string, values: ChatButtonBarProps['values']): string =>
  values.target === null && message.includes(CHAT_BUTTON_VARIABLES.target.token)
    ? CHAT_BUTTON_COPY.needsReply
    : CHAT_BUTTON_COPY.needsLive

export interface ChatButtonBarProps {
  modes: ChatModes
  values: Record<ChatButtonVariable, string | null>
  gate: GateCheck
  onSend: (line: string) => void
}

/**
 * The moderator's buttons above the chat box, channel ones last
 * @param {ChatButtonBarProps} props - Modes, variables, gate and sender
 * @return {JSX.Element | null}
 */

export const ChatButtonBar = ({ modes, values, gate, onSend }: ChatButtonBarProps) => {
  const { preferences } = useModPreferences()
  const [isCooling, setCooling] = useState(false)
  const buttons = shownChatButtons(
    [...preferences.chatButtons, ...preferences.channelChatButtons],
    modes
  )
  if (buttons.length === 0) return null

  // A double click sends once
  const press = (line: string) => {
    setCooling(true)
    setTimeout(() => setCooling(false), LIVE_SETTINGS.chatButtonCooldownMs)
    onSend(line)
  }

  return (
    <div className={MODVIEW_CHAT_BUTTONS.bar} role="group" aria-label={CHAT_BUTTON_COPY.bar}>
      {buttons.map((button) => {
        const line = fillChatButton(button.message, values)
        // Commands are gated once parsed
        const refusal =
          line === null
            ? lackingReason(button.message, values)
            : line.startsWith('/')
              ? null
              : gate({ kind: 'say', text: line }).reason

        return (
          <ChatButtonFace
            key={button.id}
            button={button}
            disabled={isCooling || refusal !== null}
            title={refusal ?? line ?? undefined}
            onPress={() => line !== null && press(line)}
          />
        )
      })}
    </div>
  )
}
