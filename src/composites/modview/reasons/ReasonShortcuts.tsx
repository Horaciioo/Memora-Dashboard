'use client'

import { OptionTagWord } from '@/components/elements/forms/selects/OptionTagWord'
import { useReasonChoices } from '@/composites/modview/reasons/useReasonChoices'
import {
  REASON_COPY,
  REASON_LAST_COPY,
  REASON_SOURCES,
} from '@/declarations/modview/actions/reasons'
import { MODVIEW_REASONS } from '@/declarations/ui/variants'
import type { ModReasonKind } from '@/types/live/actions'
import { cn } from '@/utils/classnames'

export interface ReasonShortcutsProps {
  kind: ModReasonKind
  // Reason in the field
  value: string
  onPick: (text: string) => void
}

/**
 * Favorites and the last reason sent, one click from the field
 * @param {ReasonShortcutsProps} props - Sanction, value and pick handler
 * @return {JSX.Element}
 */

export const ReasonShortcuts = ({ kind, value, onPick }: ReasonShortcutsProps) => {
  const { favorites, last } = useReasonChoices(kind)
  const copy = REASON_LAST_COPY[kind]

  return (
    <div className={MODVIEW_REASONS.picks}>
      <p className={MODVIEW_REASONS.head}>{REASON_COPY.favorites}</p>
      {favorites.length === 0 && <p className={MODVIEW_REASONS.empty}>{REASON_COPY.noFavorite}</p>}
      {favorites.map((choice) => (
        <button
          key={choice.id}
          type="button"
          className={cn(MODVIEW_REASONS.pick, value === choice.text && MODVIEW_REASONS.pickOn)}
          aria-pressed={value === choice.text}
          title={choice.text}
          onClick={() => onPick(choice.text)}
        >
          <span className={MODVIEW_REASONS.pickTitle}>
            <span className={MODVIEW_REASONS.pickName}>{choice.name}</span>
          </span>
          <span className={MODVIEW_REASONS.pickText}>{choice.text}</span>
        </button>
      ))}

      <button
        type="button"
        className={cn(MODVIEW_REASONS.pick, MODVIEW_REASONS.last)}
        disabled={!last}
        title={last?.text}
        onClick={() => last && onPick(last.text)}
      >
        <span className={MODVIEW_REASONS.pickTitle}>
          <span className={MODVIEW_REASONS.pickName}>
            {last ? copy.last.replace('{name}', last.name) : copy.none}
          </span>
        </span>
        {last?.source && <OptionTagWord tag={REASON_SOURCES[last.source]} />}
      </button>
    </div>
  )
}
