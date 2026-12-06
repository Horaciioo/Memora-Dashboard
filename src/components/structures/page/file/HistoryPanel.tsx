'use client'

import { useId } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { Button } from '@/components/elements/actions/Button'
import { useFocusTrap } from '@/core/hooks/interaction/layout/overlay/useFocusTrap'
import { useScrollLock } from '@/core/hooks/interaction/layout/overlay/useScrollLock'
import { SESSION_FILE_COPY } from '@/declarations/ui/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { NESTED_BOX, RAIL_POPOVER } from '@/declarations/ui/blocks'
import { HISTORY_PANEL } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface HistoryPanelProps {
  title: string
  open: boolean
  onClose: () => void
  children: ReactNode
}

/**
 * Side panel under top bar
 * @param {HistoryPanelProps} props - Title & journal
 * @return {JSX.Element | null}
 */

export const HistoryPanel = ({ title, open, onClose, children }: HistoryPanelProps) => {
  const containerRef = useFocusTrap(open, onClose)
  const titleId = useId()
  const HistoryIcon = ICONS.history
  useScrollLock(open)

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <>
      <div className={HISTORY_PANEL.catcher} role="presentation" onMouseDown={onClose} />
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={HISTORY_PANEL.panel}
      >
        <div className={RAIL_POPOVER.head}>
          <HistoryIcon className={RAIL_POPOVER.headGlyph} aria-hidden="true" />
          <h2 id={titleId} className={RAIL_POPOVER.headTitle}>
            {title}
          </h2>
          <Button
            variant="icon"
            icon="collapseRight"
            aria-label={SESSION_FILE_COPY.historyClose}
            title={SESSION_FILE_COPY.historyClose}
            onClick={onClose}
            className={HISTORY_PANEL.close}
          />
        </div>
        <div className={cn(HISTORY_PANEL.body, NESTED_BOX.frame)}>
          <div className={cn(NESTED_BOX.group, HISTORY_PANEL.group)}>{children}</div>
        </div>
      </div>
    </>,
    document.body
  )
}
