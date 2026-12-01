'use client'

import type { PointerEvent, Ref } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { ChatButtonEditor } from '@/composites/modview/chatButtons/ChatButtonEditor'
import { ChatButtonFace, chatButtonName } from '@/composites/modview/chatButtons/ChatButtonFace'
import { CHAT_BUTTON_COPY } from '@/declarations/modview/settings/chatButtons'
import { CHAT_MODES } from '@/declarations/modview/registries'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_ACTION_EDITOR, MODVIEW_CHAT_BUTTONS } from '@/declarations/ui/variants'
import type { ModChatButton } from '@/types/live/preferences'
import { cn } from '@/utils/classnames'

export interface ChatButtonCardProps {
  button: ModChatButton
  isOpen: boolean
  isDragged: boolean
  register: Ref<HTMLLIElement>
  onGrab: (event: PointerEvent<HTMLElement>) => void
  onToggle: () => void
  onChange: (patch: Partial<ModChatButton>) => void
  onRemove: () => void
}

/**
 * One button of a list, draggable, its editor folding under it
 * @param {ChatButtonCardProps} props - Button, state and gestures
 * @return {JSX.Element}
 */

export const ChatButtonCard = ({
  button,
  isOpen,
  isDragged,
  register,
  onGrab,
  onToggle,
  onChange,
  onRemove,
}: ChatButtonCardProps) => {
  const DragIcon = ICONS.drag
  const when =
    button.showWhen === 'always' ? CHAT_BUTTON_COPY.always : CHAT_MODES.label(button.showWhen)

  return (
    <li
      ref={register}
      className={cn(MODVIEW_ACTION_EDITOR.card, isDragged && MODVIEW_ACTION_EDITOR.dragging)}
    >
      <div className={MODVIEW_ACTION_EDITOR.cardRow}>
        <span
          className={cn(MODVIEW_ACTION_EDITOR.grip, MODVIEW_CHAT_BUTTONS.grip)}
          title={CHAT_BUTTON_COPY.grab}
          onPointerDown={onGrab}
        >
          <DragIcon className={MODVIEW_ACTION_EDITOR.iconGlyph} aria-hidden="true" />
        </span>
        <ChatButtonFace button={button} />
        <div className={MODVIEW_ACTION_EDITOR.cardBody}>
          <p className={MODVIEW_ACTION_EDITOR.cardTitle}>{chatButtonName(button)}</p>
          <p className={MODVIEW_ACTION_EDITOR.cardLine}>{button.message}</p>
          <p className={MODVIEW_ACTION_EDITOR.cardLine}>
            {CHAT_BUTTON_COPY.visibleLine.replace('{when}', when.toLowerCase())}
          </p>
        </div>
        <div className={MODVIEW_ACTION_EDITOR.cardButtons}>
          <Button variant="ghost" icon="settings" aria-expanded={isOpen} onClick={onToggle}>
            {CHAT_BUTTON_COPY.edit}
          </Button>
          <Button variant="ghost" icon="remove" onClick={onRemove}>
            {CHAT_BUTTON_COPY.remove}
          </Button>
        </div>
      </div>
      {isOpen && <ChatButtonEditor button={button} onChange={onChange} />}
    </li>
  )
}
