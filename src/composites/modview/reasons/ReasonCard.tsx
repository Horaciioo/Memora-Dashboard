'use client'

import type { CSSProperties, PointerEvent, Ref } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { FavoriteStar } from '@/components/elements/display/FavoriteStar'
import { ReasonEditor } from '@/composites/modview/reasons/ReasonEditor'
import { MODVIEW_ACTION_KINDS } from '@/declarations/modview/actions/actions'
import { REASON_COPY, REASON_LIMITS } from '@/declarations/modview/actions/reasons'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import {
  BUTTON_STYLES,
  MODVIEW_ACTION_EDITOR,
  MODVIEW_CHAT_BUTTONS,
  MODVIEW_REASONS,
} from '@/declarations/ui/variants'
import type { ModSavedReason } from '@/types/live/actions'
import { cn } from '@/utils/classnames'

export interface ReasonCardProps {
  reason: ModSavedReason
  isOpen: boolean
  isDragged: boolean
  // Another favorite fits
  hasFavoriteRoom: boolean
  register: Ref<HTMLLIElement>
  onGrab: (event: PointerEvent<HTMLElement>) => void
  onToggle: () => void
  onChange: (patch: Partial<ModSavedReason>) => void
  onRemove: () => void
}

/**
 * One saved reason, draggable, its editor folding under it
 * @param {ReasonCardProps} props - Reason, state and gestures
 * @return {JSX.Element}
 */

export const ReasonCard = ({
  reason,
  isOpen,
  isDragged,
  hasFavoriteRoom,
  register,
  onGrab,
  onToggle,
  onChange,
  onRemove,
}: ReasonCardProps) => {
  const DragIcon = ICONS.drag
  const kind = MODVIEW_ACTION_KINDS[reason.kind]
  const KindIcon = ICONS[kind.icon as IconName]
  const isBlocked = !reason.isFavorite && !hasFavoriteRoom
  const star = reason.isFavorite ? REASON_COPY.unfavorite : REASON_COPY.favorite

  return (
    <li
      ref={register}
      style={{ '--tone': kind.tone } as CSSProperties}
      className={cn(MODVIEW_ACTION_EDITOR.card, isDragged && MODVIEW_ACTION_EDITOR.dragging)}
    >
      <div className={MODVIEW_ACTION_EDITOR.cardRow}>
        <span
          className={cn(MODVIEW_ACTION_EDITOR.grip, MODVIEW_CHAT_BUTTONS.grip)}
          title={REASON_COPY.grab}
          onPointerDown={onGrab}
        >
          <DragIcon className={MODVIEW_ACTION_EDITOR.iconGlyph} aria-hidden="true" />
        </span>
        <KindIcon className={MODVIEW_ACTION_EDITOR.glyph} aria-hidden="true" />
        <div className={MODVIEW_ACTION_EDITOR.cardBody}>
          <p className={MODVIEW_ACTION_EDITOR.cardTitle}>
            {reason.name.trim() || REASON_COPY.unnamed}
          </p>
          <p className={MODVIEW_ACTION_EDITOR.cardLine}>{kind.label}</p>
          <p className={cn(MODVIEW_ACTION_EDITOR.cardLine, 'line-clamp-2')}>{reason.text}</p>
        </div>
        <button
          type="button"
          className={BUTTON_STYLES.icon}
          aria-pressed={reason.isFavorite}
          aria-label={star}
          title={
            isBlocked
              ? REASON_COPY.favoritesFull.replace('{max}', String(REASON_LIMITS.maxFavorites))
              : star
          }
          disabled={isBlocked}
          onClick={() => onChange({ isFavorite: !reason.isFavorite })}
        >
          <FavoriteStar className={MODVIEW_REASONS.star} isOutline={!reason.isFavorite} />
        </button>
        <div className={MODVIEW_ACTION_EDITOR.cardButtons}>
          <Button variant="ghost" icon="settings" aria-expanded={isOpen} onClick={onToggle}>
            {REASON_COPY.edit}
          </Button>
          <Button variant="ghost" icon="remove" onClick={onRemove}>
            {REASON_COPY.remove}
          </Button>
        </div>
      </div>
      {isOpen && <ReasonEditor reason={reason} onChange={onChange} />}
    </li>
  )
}
