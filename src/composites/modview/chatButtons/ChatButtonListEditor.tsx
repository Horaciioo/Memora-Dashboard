'use client'

import { useState } from 'react'

import { ChatButtonCard } from '@/composites/modview/chatButtons/ChatButtonCard'
import { useChatButtonsDraft } from '@/composites/modview/chatButtons/useChatButtonsDraft'
import { usePointerSort } from '@/composites/modview/chatButtons/usePointerSort'
import type { ChatButtonList } from '@/composites/modview/chatButtons/useChatButtonsDraft'
import { CHAT_BUTTON_COPY } from '@/declarations/modview/settings/chatButtons'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import {
  MODVIEW_ACTION_EDITOR,
  MODVIEW_CHAT_BUTTONS,
  OFFENSE_SHEET,
} from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

/**
 * One list of buttons and its add box
 * @param {Object} props - List props
 * @param {ChatButtonList} props.list - Preference name
 * @param {string} props.title - Section title
 * @return {JSX.Element}
 */

export const ChatButtonListEditor = ({ list, title }: { list: ChatButtonList; title: string }) => {
  const { draft, isFull, patch, move, add, remove } = useChatButtonsDraft(list)
  const [openId, setOpenId] = useState<string | null>(null)
  const sort = usePointerSort(move)
  const AddIcon = ICONS.add

  return (
    <div className={OFFENSE_SHEET.block}>
      <span className={OFFENSE_SHEET.label}>{title}</span>
      <ul className={cn(MODVIEW_ACTION_EDITOR.list, MODVIEW_CHAT_BUTTONS.list)} {...sort.list}>
        {draft.map((button) => (
          <ChatButtonCard
            key={button.id}
            button={button}
            isOpen={openId === button.id}
            isDragged={sort.heldId === button.id}
            register={sort.register(button.id)}
            onGrab={sort.grab(button.id)}
            onToggle={() => setOpenId(openId === button.id ? null : button.id)}
            onChange={(values) => patch(button.id, values)}
            onRemove={() => remove(button.id)}
          />
        ))}
        <li>
          <button
            type="button"
            className={MODVIEW_ACTION_EDITOR.newBox}
            disabled={isFull}
            title={isFull ? CHAT_BUTTON_COPY.full : undefined}
            onClick={() => setOpenId(add())}
          >
            <AddIcon className={MODVIEW_ACTION_EDITOR.iconGlyph} aria-hidden="true" />
            {CHAT_BUTTON_COPY.add}
          </button>
        </li>
      </ul>
    </div>
  )
}
