'use client'

import { useState } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'
import { DIRECTIVES_COPY as COPY } from '@/declarations/lives/directives'
import { MODVIEW_DIRECTIVES as STYLES } from '@/declarations/ui/variants'

export interface DirectivesComposerProps {
  isSending: boolean
  onSubmit: (body: string) => Promise<boolean>
  onClose: () => void
}

/**
 * Field writing one directive
 * @param {DirectivesComposerProps} props - Composer props
 * @return {JSX.Element}
 */

export const DirectivesComposer = ({ isSending, onSubmit, onClose }: DirectivesComposerProps) => {
  const [body, setBody] = useState('')

  const submit = async () => {
    if (await onSubmit(body)) onClose()
  }

  return (
    <div className={STYLES.composer}>
      <textarea
        autoFocus
        value={body}
        maxLength={LIVE_SETTINGS.directiveMaxLength}
        placeholder={COPY.placeholder}
        aria-label={COPY.add}
        className={STYLES.field}
        onChange={(event) => setBody(event.target.value)}
      />
      <div className={STYLES.actions}>
        <Button variant="secondary" onClick={onClose}>
          {COPY.cancel}
        </Button>
        <Button variant="primary" disabled={!body.trim() || isSending} onClick={submit}>
          {COPY.save}
        </Button>
      </div>
    </div>
  )
}
