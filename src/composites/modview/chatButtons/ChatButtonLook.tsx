'use client'

import { Button } from '@/components/elements/actions/Button'
import { Input } from '@/components/elements/forms/inputs/Input'
import type { ChatButtonEditorProps } from '@/composites/modview/chatButtons/ChatButtonEditor'
import {
  CHAT_BUTTON_COPY,
  CHAT_BUTTON_ICONS,
  CHAT_BUTTON_ICON_NAMES,
  CHAT_BUTTON_LIMITS,
  CHAT_BUTTON_LOOKS,
} from '@/declarations/modview/settings/chatButtons'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_ACTION_EDITOR } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

/**
 * Text or icon face of a button
 * @param {ChatButtonEditorProps} props - Button and change handler
 * @return {JSX.Element}
 */

export const ChatButtonLook = ({ button, onChange }: ChatButtonEditorProps) => {
  const labelName = button.look === 'icon' ? CHAT_BUTTON_COPY.iconName : CHAT_BUTTON_COPY.label

  return (
    <>
      <div className={MODVIEW_ACTION_EDITOR.field}>
        <span className={MODVIEW_ACTION_EDITOR.label}>{CHAT_BUTTON_COPY.look}</span>
        <div className={MODVIEW_ACTION_EDITOR.looks}>
          {CHAT_BUTTON_LOOKS.map((look) => (
            <Button
              key={look}
              variant={button.look === look ? 'primary' : 'secondary'}
              aria-pressed={button.look === look}
              onClick={() => onChange({ look })}
            >
              {CHAT_BUTTON_COPY.looks[look]}
            </Button>
          ))}
        </div>
      </div>

      <div className={MODVIEW_ACTION_EDITOR.field}>
        <span className={MODVIEW_ACTION_EDITOR.label}>{labelName}</span>
        <Input
          value={button.label}
          maxLength={CHAT_BUTTON_LIMITS.maxLabel}
          placeholder={CHAT_BUTTON_COPY.labelHint}
          aria-label={labelName}
          onChange={(event) => onChange({ label: event.target.value })}
        />
      </div>

      {button.look === 'icon' && (
        <div className={MODVIEW_ACTION_EDITOR.field}>
          <span className={MODVIEW_ACTION_EDITOR.label}>{CHAT_BUTTON_COPY.icon}</span>
          <div
            className={MODVIEW_ACTION_EDITOR.icons}
            role="group"
            aria-label={CHAT_BUTTON_COPY.icon}
          >
            {CHAT_BUTTON_ICON_NAMES.map((name) => {
              const Icon = ICONS[name]

              return (
                <button
                  key={name}
                  type="button"
                  className={cn(
                    MODVIEW_ACTION_EDITOR.iconButton,
                    button.icon === name && MODVIEW_ACTION_EDITOR.iconOn
                  )}
                  aria-pressed={button.icon === name}
                  aria-label={CHAT_BUTTON_ICONS[name].label}
                  title={CHAT_BUTTON_ICONS[name].label}
                  onClick={() => onChange({ icon: name })}
                >
                  <Icon className={MODVIEW_ACTION_EDITOR.iconGlyph} aria-hidden="true" />
                </button>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}
