'use client'

import { useEffect, useRef, useState } from 'react'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { FILTER_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface SearchFoldProps {
  label: string
  value: string
  onChange: (value: string) => void
}

/**
 * Search glyph unfolding its field
 * @param {string} label - Accessible label and placeholder
 * @param {string} value - Typed words
 * @param {(value: string) => void} onChange - Change handler
 * @return {JSX.Element}
 */

export const SearchFold = ({ label, value, onChange }: SearchFoldProps) => {
  const [isOpen, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const SearchIcon = ICONS.search

  // Opening the field always hands it the keyboard focus
  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  return (
    <div className={FILTER_STYLES.searchGroup}>
      <button
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        onClick={() => setOpen((open) => !open)}
        className={cn(
          FILTER_STYLES.iconButton,
          value.trim().length > 0 && FILTER_STYLES.iconButtonActive
        )}
      >
        <SearchIcon className={FILTER_STYLES.glyph} aria-hidden="true" />
      </button>
      <input
        ref={inputRef}
        value={value}
        tabIndex={isOpen ? 0 : -1}
        aria-label={label}
        placeholder={label}
        onChange={(event) => onChange(event.target.value)}
        className={cn(FILTER_STYLES.searchInput, isOpen && FILTER_STYLES.searchInputOpen)}
      />
    </div>
  )
}
