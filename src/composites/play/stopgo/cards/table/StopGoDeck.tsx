'use client'

import { useEffect } from 'react'
import type { CSSProperties } from 'react'

import { StopGoLamp } from '@/composites/play/stopgo/art/StopGoLamp'
import { StopGoCardBack } from '@/composites/play/stopgo/cards/StopGoCard'
import { STOPGO_HAND_COPY } from '@/declarations/play/stopgo/copy'
import { STOPGO_SETTINGS } from '@/declarations/play/stopgo/settings'
import { STOPGO_HAND } from '@/declarations/ui/variants/games/play/stopgo'
import { cn } from '@/utils/classnames'

// Words under the light
const STOPGO_LIGHT_COPY = {
  green: STOPGO_HAND_COPY.lightGreen,
  red: STOPGO_HAND_COPY.lightRed,
  broken: STOPGO_HAND_COPY.lightBroken,
} as const

// Cards of the stack
const STACK = [0, 1, 2, 3]

export interface StopGoDeckProps {
  pileCount: number
  // Changes at each reshuffle
  shuffleNo: number
  // The player owes a card
  isWaiting: boolean
  isSaving: boolean
  // Own turn
  isTurn: boolean
  // Own light green red malus
  light: 'green' | 'red' | 'broken'
  onDraw: () => void
}

/**
 * Loose deck top right
 * @param {StopGoDeckProps} props - Deck
 * @return {JSX.Element}
 */

export const StopGoDeck = ({
  pileCount,
  shuffleNo,
  isWaiting,
  isSaving,
  isTurn,
  light,
  onDraw,
}: StopGoDeckProps) => {
  // Space takes card of turn
  useEffect(() => {
    if (!isWaiting || isSaving) return
    const onKey = (event: KeyboardEvent) => {
      const field = event.target instanceof HTMLElement ? event.target.tagName : ''
      if (event.code !== 'Space' || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(field)) return
      event.preventDefault()
      onDraw()
    }
    window.addEventListener('keydown', onKey)

    return () => window.removeEventListener('keydown', onKey)
  }, [isWaiting, isSaving, onDraw])

  return (
    <div className={cn(STOPGO_HAND.deck, isWaiting && STOPGO_HAND.deckReady)}>
      <button
        key={shuffleNo}
        type="button"
        className={cn(STOPGO_HAND.deckStack, shuffleNo > 0 && STOPGO_HAND.deckShuffle)}
        style={{ '--shuffle': `${STOPGO_SETTINGS.shuffleMs}ms` } as CSSProperties}
        disabled={!isWaiting || isSaving}
        aria-label={isWaiting ? STOPGO_HAND_COPY.draw : STOPGO_HAND_COPY.pile}
        title={isWaiting ? STOPGO_HAND_COPY.drawHint : undefined}
        onClick={onDraw}
      >
        {STACK.map((layer) => (
          <span
            key={layer}
            className={STOPGO_HAND.deckCard}
            style={{ '--layer': layer } as CSSProperties}
          >
            <StopGoCardBack />
          </span>
        ))}
      </button>
      <div className={STOPGO_HAND.deckInfo}>
        <small>
          {isWaiting ? STOPGO_HAND_COPY.draw : STOPGO_HAND_COPY.pile} {pileCount}
        </small>
        {isTurn && (
          <span className={STOPGO_HAND.light} data-light={light}>
            <StopGoLamp light={light} />
            {STOPGO_LIGHT_COPY[light]}
          </span>
        )}
      </div>
    </div>
  )
}
