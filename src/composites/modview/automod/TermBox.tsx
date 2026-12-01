'use client'

import type { ReactNode } from 'react'

import { MODVIEW_PERSONAL_COPY } from '@/declarations/modview/settings/personal'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_TERMS } from '@/declarations/ui/variants'

export interface TermBoxProps {
  term: string
  // Absent when word read only
  onRemove?: () => void
  title?: string
  // Settings of the word
  children?: ReactNode
}

/**
 * One word in its own box
 * @param {TermBoxProps} props - Word
 * @return {JSX.Element}
 */

export const TermBox = ({ term, onRemove, title, children }: TermBoxProps) => {
  const label = MODVIEW_PERSONAL_COPY.remove.replace('{term}', term)

  return (
    <li className={MODVIEW_TERMS.item} title={title}>
      <span className={MODVIEW_TERMS.word}>{term}</span>
      <span className={MODVIEW_TERMS.tools}>
        {children}
        {onRemove && (
          <button
            type="button"
            className={MODVIEW_TERMS.remove}
            aria-label={label}
            title={label}
            onClick={onRemove}
          >
            <ICONS.close className={MODVIEW_TERMS.removeIcon} aria-hidden="true" />
          </button>
        )}
      </span>
    </li>
  )
}
