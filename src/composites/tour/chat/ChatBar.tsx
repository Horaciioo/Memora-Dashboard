'use client'

import { useEffect, useRef, useState } from 'react'

import { ThemeIconButton } from '@/components/elements/actions/ThemeIconButton'
import { ChatTimer } from '@/composites/tour/chat/ChatTimer'
import { useMutation } from '@/core/hooks/data/system/useMutation'
import { apiPost } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { FORM_SETTINGS } from '@/declarations/configurations/settings'
import type { ChatAsk } from '@/declarations/tour/chat'
import { TOUR_COPY } from '@/declarations/tour/copy'
import { TOUR_CHAT } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface ChatBarProps {
  // Written so far for member
  draft: string
  // Wait before the next part
  holdMs: number | null
  // Question waiting
  ask: ChatAsk | null
  onSend: (text: string) => void
}

/**
 * The member's chat bar
 * @param {ChatBarProps} props - Text written so far
 * @return {JSX.Element}
 */

export const ChatBar = ({ draft, holdMs, ask, onSend }: ChatBarProps) => {
  const isOpen = ask === 'hurdleNote' || ask === 'hurdleWrite'
  const isWriting = draft.length > 0
  const field = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState('')
  // Glow ends after pointer on bar
  const [isTouched, setTouched] = useState(false)
  const { run, isSaving } = useMutation()

  // Bar takes focus on open
  useEffect(() => {
    if (isOpen) field.current?.focus()
  }, [isOpen])

  // One line
  useEffect(() => {
    const area = field.current
    if (!area) return

    area.style.height = 'auto'
    area.style.height = `${area.scrollHeight}px`
  }, [text, isOpen])

  // Note kept on member file
  const send = async () => {
    const body = text.trim()
    if (!body) return

    const saved = await run(() => apiPost(API_ROUTES.tourHurdle, { body }))
    if (!saved) return

    setText('')
    onSend(body)
  }

  return (
    <div className={TOUR_CHAT.bar}>
      <ThemeIconButton className={TOUR_CHAT.barTheme} />
      <div
        className={cn(
          TOUR_CHAT.barBox,
          isOpen && TOUR_CHAT.barBoxOpen,
          isOpen && !isTouched && TOUR_CHAT.barGlow
        )}
        onPointerEnter={() => setTouched(true)}
        role="group"
        aria-label={TOUR_COPY.inputLabel}
      >
        {isOpen ? (
          <>
            <textarea
              ref={field}
              rows={1}
              value={text}
              maxLength={FORM_SETTINGS.noteMaxLength}
              placeholder={TOUR_COPY.inputHurdlePlaceholder}
              aria-label={TOUR_COPY.inputLabel}
              disabled={isSaving}
              className={TOUR_CHAT.barField}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  void send()
                }
              }}
            />
          </>
        ) : (
          <>
            <p className={cn(TOUR_CHAT.barText, !isWriting && TOUR_CHAT.barPlaceholder)}>
              {isWriting ? draft : holdMs ? TOUR_COPY.inputWaiting : TOUR_COPY.inputPlaceholder}
              {isWriting && <span className={TOUR_CHAT.barCaret} aria-hidden="true" />}
            </p>
            {holdMs && <ChatTimer key={holdMs} ms={holdMs} />}
          </>
        )}
      </div>
    </div>
  )
}
