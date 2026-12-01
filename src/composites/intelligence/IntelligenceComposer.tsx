'use client'

import { useState } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { INTELLIGENCE_COPY } from '@/declarations/intelligence/copy'
import { ASSISTANT_STYLES, INTELLIGENCE_STYLES } from '@/declarations/ui/variants'

export interface IntelligenceComposerProps {
  onSend: (text: string) => void
}

/**
 * Writing field of the page
 * @param {(text: string) => void} onSend - Sends the words
 * @return {JSX.Element}
 */

export const IntelligenceComposer = ({ onSend }: IntelligenceComposerProps) => {
  const [term, setTerm] = useState('')

  const submit = () => {
    if (!term.trim()) return

    onSend(term.trim())
    setTerm('')
  }

  return (
    <>
      <form
        className={INTELLIGENCE_STYLES.composer}
        onSubmit={(event) => {
          event.preventDefault()
          submit()
        }}
      >
        <textarea
          rows={1}
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          onKeyDown={(event) => {
            // Enter sends
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              submit()
            }
          }}
          placeholder={INTELLIGENCE_COPY.placeholder}
          aria-label={INTELLIGENCE_COPY.placeholder}
          className={INTELLIGENCE_STYLES.input}
        />
        <span className={INTELLIGENCE_STYLES.send}>
          <Button
            type="submit"
            variant="primary"
            className={ASSISTANT_STYLES.reply}
            icon="forward"
            disabled={!term.trim()}
            aria-label={INTELLIGENCE_COPY.send}
          />
        </span>
      </form>
      <p className={INTELLIGENCE_STYLES.notice}>{INTELLIGENCE_COPY.notice}</p>
    </>
  )
}
