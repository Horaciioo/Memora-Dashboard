'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'

import { useWritten } from '@/core/hooks/interaction/scenes/useWritten'
import { mentionLength, mentionPrefix } from '@/utils/format/chat/mentions'
import { MentionText } from '@/components/elements/display/text/MentionText'
import { BrainMark } from '@/components/elements/display/marks/BrainMark'
import { ASSISTANT_COPY } from '@/declarations/assistant/copy'
import { ASSISTANT_STYLES, FLOATING_ADD_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface MemoraTurnProps {
  text: string
  // Same speaker no name
  isFollow?: boolean
  // Time Memora starts writing it
  startAt?: number
  // Relative wait before writing
  delayMs?: number
  // Already written long ago
  isPast?: boolean
  children?: ReactNode
}

/**
 * One line from Memora
 * @param {string} text - Line shown
 * @param {boolean} [isFollow] - Continues the previous line
 * @param {number} [startAt] - Time writing starts
 * @param {boolean} [isPast] - Shown at once
 * @param {number} [delayMs] - Wait from mount
 * @param {ReactNode} [children] - Details & answers
 * @return {JSX.Element}
 */

export const MemoraTurn = ({
  text,
  isFollow,
  startAt,
  delayMs,
  isPast,
  children,
}: MemoraTurnProps) => {
  const length = mentionLength(text)
  // Fixed once when the line mounts
  const [waitMs] = useState(() => delayMs ?? (startAt ? Math.max(0, startAt - Date.now()) : 0))
  const typed = useWritten(isPast ? 0 : length, 0, waitMs)
  const written = isPast ? length : typed
  const isDone = written >= length

  // Queued lines stay unseen
  if (waitMs > 0 && written === 0) return null

  return (
    <div className={cn(ASSISTANT_STYLES.memora, !isFollow && ASSISTANT_STYLES.groupBreak)}>
      <span className={ASSISTANT_STYLES.avatar}>
        {!isFollow && <BrainMark motion="idle" className={ASSISTANT_STYLES.avatarMark} />}
      </span>
      <div className={ASSISTANT_STYLES.body}>
        {!isFollow && <span className={ASSISTANT_STYLES.author}>{ASSISTANT_COPY.name}</span>}
        {text && (
          <p className={ASSISTANT_STYLES.line}>
            <MentionText text={mentionPrefix(text, written)} />
            {!isDone && <span className={FLOATING_ADD_STYLES.chatCaret} aria-hidden="true" />}
          </p>
        )}
        {isDone && children}
      </div>
    </div>
  )
}
