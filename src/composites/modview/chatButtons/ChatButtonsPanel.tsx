'use client'

import { MaturityTag } from '@/components/elements/display/MaturityTag'
import { ChatButtonFace } from '@/composites/modview/chatButtons/ChatButtonFace'
import { ChatButtonListEditor } from '@/composites/modview/chatButtons/ChatButtonListEditor'
import { useModPreferences } from '@/core/hooks/interaction/state/moderation/useModPreferences'
import { CHAT_BUTTON_COPY } from '@/declarations/modview/settings/chatButtons'
import {
  MODVIEW_ACTION_EDITOR,
  MODVIEW_CHAT_BUTTONS,
  OFFENSE_SHEET,
} from '@/declarations/ui/variants'

/**
 * Chat buttons settings page
 * @param {Object} props - Page props
 * @param {string | null} props.channel - Live channel
 * @return {JSX.Element}
 */

export const ChatButtonsPanel = ({ channel }: { channel: string | null }) => {
  const { preferences } = useModPreferences()
  const buttons = [...preferences.chatButtons, ...preferences.channelChatButtons]

  return (
    <div className={OFFENSE_SHEET.column}>
      <div className={OFFENSE_SHEET.block}>
        <span className={OFFENSE_SHEET.label}>
          {CHAT_BUTTON_COPY.previewHead} <MaturityTag maturity="new" compact interactive={false} />
        </span>
        <p className={MODVIEW_CHAT_BUTTONS.note}>{CHAT_BUTTON_COPY.intro}</p>
        <div className={MODVIEW_ACTION_EDITOR.preview}>
          {buttons.length === 0 ? (
            <p className={MODVIEW_CHAT_BUTTONS.note}>{CHAT_BUTTON_COPY.previewEmpty}</p>
          ) : (
            <div className={MODVIEW_CHAT_BUTTONS.bar}>
              {buttons.map((button) => (
                <ChatButtonFace key={button.id} button={button} />
              ))}
            </div>
          )}
        </div>
      </div>

      <ChatButtonListEditor list="chatButtons" title={CHAT_BUTTON_COPY.everywhere} />
      {channel ? (
        <ChatButtonListEditor
          list="channelChatButtons"
          title={CHAT_BUTTON_COPY.channel.replace('{channel}', channel)}
        />
      ) : (
        <p className={MODVIEW_CHAT_BUTTONS.note}>{CHAT_BUTTON_COPY.channelAway}</p>
      )}
    </div>
  )
}
