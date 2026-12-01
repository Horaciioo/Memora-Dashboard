'use client'

import { BrainMark } from '@/components/elements/display/marks/BrainMark'
import { Glyph } from '@/components/elements/display/glyphs/Glyph'
import { usePaletteEntries } from '@/core/hooks/interaction/layout/usePaletteEntries'
import { ASSISTANT_COPY } from '@/declarations/assistant/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { PALETTE_STYLES } from '@/declarations/ui/variants'

export interface SearchSuggestionsProps {
  onGo: (href: string) => void
  onTry: (sentence: string) => void
}

/**
 * Palette empty state
 * @param {SearchSuggestionsProps} props - Handlers
 * @return {JSX.Element}
 */

export const SearchSuggestions = ({ onGo, onTry }: SearchSuggestionsProps) => {
  const { asks, tries, shortcuts, recents } = usePaletteEntries()

  return (
    <div>
      {asks.length > 0 && <p className={PALETTE_STYLES.group}>{ASSISTANT_COPY.paletteAsks}</p>}
      {asks.map(({ offer, icon }) => {
        const Icon = ICONS[icon]

        return (
          <button
            key={offer.ask}
            type="button"
            onClick={() => onGo(offer.href)}
            className={PALETTE_STYLES.suggestion}
          >
            <Icon className={PALETTE_STYLES.suggestionIcon} aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate">{offer.ask}</span>
          </button>
        )
      })}
      {tries.length > 0 && <p className={PALETTE_STYLES.group}>{ASSISTANT_COPY.paletteTries}</p>}
      {tries.map((sentence) => (
        <button
          key={sentence}
          type="button"
          onClick={() => onTry(sentence)}
          className={PALETTE_STYLES.suggestion}
        >
          <BrainMark motion="idle" className={PALETTE_STYLES.suggestionIcon} />
          <span className="min-w-0 flex-1 truncate">{sentence}</span>
        </button>
      ))}
      {recents.length > 0 && (
        <p className={PALETTE_STYLES.group}>{ASSISTANT_COPY.paletteRecents}</p>
      )}
      {recents.map((item) => {
        const Icon = ICONS[item.icon]

        return (
          <button
            key={item.href}
            type="button"
            onClick={() => onGo(item.href)}
            className={PALETTE_STYLES.suggestion}
          >
            {item.emoji ? (
              <Glyph value={item.emoji} size="row" />
            ) : (
              <Icon className={PALETTE_STYLES.suggestionIcon} aria-hidden="true" />
            )}
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
          </button>
        )
      })}
      {shortcuts.length > 0 && <p className={PALETTE_STYLES.group}>{ASSISTANT_COPY.paletteGoes}</p>}
      <div className={PALETTE_STYLES.chips}>
        {shortcuts.map((item) => {
          const Icon = ICONS[item.icon]

          return (
            <button
              key={item.href}
              type="button"
              onClick={() => onGo(item.href)}
              className={PALETTE_STYLES.chip}
            >
              <Icon className={PALETTE_STYLES.chipIcon} aria-hidden="true" />
              {item.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
