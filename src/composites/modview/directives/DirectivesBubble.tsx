'use client'

import { DIRECTIVES_COPY as COPY } from '@/declarations/lives/directives'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_DIRECTIVES as STYLES } from '@/declarations/ui/variants'
import type { LiveDirective } from '@/types/live/directives'

export interface DirectivesBubbleProps {
  directives: LiveDirective[]
  onDismiss: () => void
  // Placement of the bubble
  className?: string
}

/**
 * Bubble announcing new directives
 * @param {DirectivesBubbleProps} props - Bubble props
 * @return {JSX.Element}
 */

export const DirectivesBubble = ({
  directives,
  onDismiss,
  className = STYLES.bubble,
}: DirectivesBubbleProps) => {
  const CloseIcon = ICONS.close

  return (
    <div className={className} role="status">
      <div className={STYLES.bubbleHead}>
        <span className={STYLES.bubbleTitle}>{COPY.newTitle}</span>
        <button
          type="button"
          className={STYLES.bubbleClose}
          aria-label={COPY.close}
          onClick={onDismiss}
        >
          <CloseIcon className={STYLES.bubbleCloseIcon} aria-hidden="true" />
        </button>
      </div>
      <div className={STYLES.bubbleBody}>
        {directives.map((directive) => (
          <p key={directive.id}>
            {directives.length > 1 ? COPY.bullet : ''}
            {directive.body}
          </p>
        ))}
      </div>
    </div>
  )
}
