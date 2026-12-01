'use client'

import { Button } from '@/components/elements/actions/Button'
import { Input } from '@/components/elements/forms/inputs/Input'
import { ColourField } from '@/components/elements/forms/pickers/ColourField'
import { SelectMenu } from '@/components/elements/forms/selects/SelectMenu'
import { ChatButtonLook } from '@/composites/modview/chatButtons/ChatButtonLook'
import {
  CHAT_BUTTON_COPY,
  CHAT_BUTTON_LIMITS,
  CHAT_BUTTON_VARIABLES,
} from '@/declarations/modview/settings/chatButtons'
import { CHAT_MODES } from '@/declarations/modview/registries'
import { MODVIEW_ACTION_EDITOR, MODVIEW_CHAT_BUTTONS } from '@/declarations/ui/variants'
import type { ModChatButton } from '@/types/live/preferences'

const WHEN_OPTIONS = [
  { value: 'always', label: CHAT_BUTTON_COPY.always },
  ...CHAT_MODES.keys.map((mode) => ({ value: mode, label: CHAT_MODES.label(mode) })),
]

export interface ChatButtonEditorProps {
  button: ModChatButton
  onChange: (patch: Partial<ModChatButton>) => void
}

/**
 * Settings of one button: message, look, colour, visibility
 * @param {ChatButtonEditorProps} props - Button and change handler
 * @return {JSX.Element}
 */

export const ChatButtonEditor = ({ button, onChange }: ChatButtonEditorProps) => (
  <div className={MODVIEW_ACTION_EDITOR.editor}>
    <div className={MODVIEW_ACTION_EDITOR.field}>
      <span className={MODVIEW_ACTION_EDITOR.label}>{CHAT_BUTTON_COPY.message}</span>
      <Input
        value={button.message}
        invalid={!button.message.trim()}
        maxLength={CHAT_BUTTON_LIMITS.maxMessage}
        placeholder={CHAT_BUTTON_COPY.messageHint}
        aria-label={CHAT_BUTTON_COPY.message}
        onChange={(event) => onChange({ message: event.target.value })}
      />
      {!button.message.trim() && (
        <p className={MODVIEW_CHAT_BUTTONS.note}>{CHAT_BUTTON_COPY.messageMissing}</p>
      )}
      <div
        className={MODVIEW_ACTION_EDITOR.looks}
        role="group"
        aria-label={CHAT_BUTTON_COPY.variables}
      >
        {Object.values(CHAT_BUTTON_VARIABLES).map(({ token, hint }) => (
          <button
            key={token}
            type="button"
            className={MODVIEW_CHAT_BUTTONS.variable}
            title={hint}
            onClick={() => onChange({ message: `${button.message}${token}` })}
          >
            {token}
          </button>
        ))}
      </div>
    </div>

    <ChatButtonLook button={button} onChange={onChange} />

    <div className={MODVIEW_ACTION_EDITOR.field}>
      <span className={MODVIEW_ACTION_EDITOR.label}>{CHAT_BUTTON_COPY.colour}</span>
      <div className={MODVIEW_ACTION_EDITOR.looks}>
        <ColourField
          id={`chat-button-colour-${button.id}`}
          hasWheel
          label={CHAT_BUTTON_COPY.colour}
          value={button.colour ?? ''}
          onChange={(colour) => onChange({ colour })}
        />
        {button.colour && (
          <Button variant="ghost" onClick={() => onChange({ colour: null })}>
            {CHAT_BUTTON_COPY.colourNone}
          </Button>
        )}
      </div>
    </div>

    <div className={MODVIEW_ACTION_EDITOR.field}>
      <span className={MODVIEW_ACTION_EDITOR.label}>{CHAT_BUTTON_COPY.showWhen}</span>
      <SelectMenu
        options={WHEN_OPTIONS}
        value={button.showWhen}
        label={CHAT_BUTTON_COPY.showWhen}
        onChange={(value) => onChange({ showWhen: value as ModChatButton['showWhen'] })}
      />
    </div>
  </div>
)
