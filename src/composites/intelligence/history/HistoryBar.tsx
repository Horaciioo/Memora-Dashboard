'use client'

import { useCallback, useRef, useState } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { ConversationMenu } from '@/composites/intelligence/history/ConversationMenu'
import type { ConversationHistory } from '@/core/hooks/data/system/useConversationHistory'
import { useOutsideDismiss } from '@/core/hooks/interaction/layout/overlay/useOutsideDismiss'
import { HISTORY_COPY } from '@/declarations/intelligence/history'
import { HISTORY_STYLES } from '@/declarations/ui/variants'

export interface HistoryBarProps {
  history: ConversationHistory
}

/**
 * History & new chat in corner
 * @param {ConversationHistory} history - Kept conversations
 * @return {JSX.Element}
 */

export const HistoryBar = ({ history }: HistoryBarProps) => {
  const [isOpen, setOpen] = useState(false)
  const bar = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])
  useOutsideDismiss(isOpen, bar, close)

  return (
    <div ref={bar} className={HISTORY_STYLES.bar}>
      <Button
        variant="icon"
        icon="clock"
        aria-label={HISTORY_COPY.title}
        aria-expanded={isOpen}
        onClick={() => setOpen((current) => !current)}
      />
      <Button
        variant="icon"
        icon="chatNew"
        aria-label={HISTORY_COPY.fresh}
        onClick={() => {
          close()
          history.fresh()
        }}
      />
      {isOpen && (
        <ConversationMenu
          history={history}
          onPick={(id) => {
            close()
            history.open(id)
          }}
        />
      )}
    </div>
  )
}
