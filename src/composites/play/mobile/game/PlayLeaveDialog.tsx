'use client'

import { createPortal } from 'react-dom'

import { Button } from '@/components/elements/actions/Button'
import { useFocusTrap } from '@/core/hooks/interaction/layout/overlay/useFocusTrap'
import { PLAY_MOBILE_COPY } from '@/declarations/play'
import { PLAY_HUB, PLAY_LEAVE_UI } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface PlayLeaveDialogProps {
  title: string
  text: string
  confirm: string
  pending: boolean
  // Cancel key label
  cancel?: string
  // Confirm is a plain key
  isCalm?: boolean
  onCancel: () => void
  onConfirm: () => void
}

/**
 * Give up or end arcade question
 * @param {PlayLeaveDialogProps} props - Copy
 * @return {JSX.Element}
 */

export const PlayLeaveDialog = ({
  title,
  text,
  confirm,
  pending,
  cancel = PLAY_MOBILE_COPY.gameLeaveKeep,
  isCalm = false,
  onCancel,
  onConfirm,
}: PlayLeaveDialogProps) => {
  const trapRef = useFocusTrap(true, onCancel)
  // Inside stage so full screen shows
  const host = document.querySelector('[data-play-stage]') ?? document.body

  return createPortal(
    // Portaled press never folds menu
    <div className={cn(PLAY_HUB.sheet, 'z-[60]')} data-floating-layer>
      <div className={PLAY_HUB.sheetScrim} onMouseDown={onCancel} />
      <div
        ref={trapRef}
        role="alertdialog"
        aria-modal="true"
        aria-label={title}
        className={cn(PLAY_HUB.sheetWindow, PLAY_LEAVE_UI.window)}
      >
        <h2 className={PLAY_LEAVE_UI.title}>{title}</h2>
        <p className={PLAY_LEAVE_UI.text}>{text}</p>
        <div className={PLAY_LEAVE_UI.keys}>
          <Button
            variant="arcadeGhost"
            className={PLAY_LEAVE_UI.key}
            onClick={onCancel}
            disabled={pending}
          >
            {cancel}
          </Button>
          <Button
            variant={isCalm ? 'arcade' : 'arcadeDanger'}
            className={PLAY_LEAVE_UI.key}
            isLoading={pending}
            onClick={onConfirm}
          >
            {confirm}
          </Button>
        </div>
      </div>
    </div>,
    host
  )
}
