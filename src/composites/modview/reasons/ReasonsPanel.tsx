'use client'

import { useState } from 'react'

import { MaturityTag } from '@/components/elements/display/MaturityTag'
import { ReasonCard } from '@/composites/modview/reasons/ReasonCard'
import { useReasonsDraft } from '@/composites/modview/reasons/useReasonsDraft'
import { usePointerSort } from '@/composites/modview/chatButtons/usePointerSort'
import { MODVIEW_ACTION_KINDS } from '@/declarations/modview/actions/actions'
import { REASON_COPY, REASON_KINDS } from '@/declarations/modview/actions/reasons'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import {
  MODVIEW_ACTION_EDITOR,
  MODVIEW_CHAT_BUTTONS,
  OFFENSE_SHEET,
} from '@/declarations/ui/variants'
import { useMenu } from '@/managers/front-end'
import { cn } from '@/utils/classnames'

/**
 * Sanction reasons settings page
 * @return {JSX.Element}
 */

export const ReasonsPanel = () => {
  const { draft, isFull, hasFavoriteRoom, patch, move, add, remove } = useReasonsDraft()
  const [openId, setOpenId] = useState<string | null>(null)
  const sort = usePointerSort(move)
  const { openMenu } = useMenu()
  const AddIcon = ICONS.add

  return (
    <div className={OFFENSE_SHEET.column}>
      <div className={OFFENSE_SHEET.block}>
        <p className={MODVIEW_CHAT_BUTTONS.note}>
          <MaturityTag maturity="new" compact interactive={false} /> {REASON_COPY.intro}
        </p>
        {draft.length === 0 && <p className={OFFENSE_SHEET.placeholder}>{REASON_COPY.empty}</p>}
        <ul className={cn(MODVIEW_ACTION_EDITOR.list, MODVIEW_CHAT_BUTTONS.list)} {...sort.list}>
          {draft.map((reason) => (
            <ReasonCard
              key={reason.id}
              reason={reason}
              isOpen={openId === reason.id}
              isDragged={sort.heldId === reason.id}
              hasFavoriteRoom={hasFavoriteRoom}
              register={sort.register(reason.id)}
              onGrab={sort.grab(reason.id)}
              onToggle={() => setOpenId(openId === reason.id ? null : reason.id)}
              onChange={(values) => patch(reason.id, values)}
              onRemove={() => remove(reason.id)}
            />
          ))}
          <li>
            <button
              type="button"
              className={MODVIEW_ACTION_EDITOR.newBox}
              disabled={isFull}
              title={isFull ? REASON_COPY.full : undefined}
              onClick={(event) => {
                // The sanction is chosen first
                const box = event.currentTarget.getBoundingClientRect()
                openMenu(
                  REASON_KINDS.map((kind) => ({
                    id: kind,
                    label: MODVIEW_ACTION_KINDS[kind].label,
                    icon: MODVIEW_ACTION_KINDS[kind].icon as IconName,
                    onSelect: () => setOpenId(add(kind)),
                  })),
                  { x: box.left, y: box.top }
                )
              }}
            >
              <AddIcon className={MODVIEW_ACTION_EDITOR.iconGlyph} aria-hidden="true" />
              {REASON_COPY.add}
            </button>
          </li>
        </ul>
      </div>
    </div>
  )
}
