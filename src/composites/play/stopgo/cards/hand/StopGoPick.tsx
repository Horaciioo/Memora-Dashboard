import type { CSSProperties } from 'react'

import { StopGoCard } from '@/composites/play/stopgo/cards/StopGoCard'
import type { StopGoHandCardView } from '@/composites/play/stopgo/cards/types'
import { STOPGO_HAND } from '@/declarations/ui/variants/games/play/stopgo'

export interface StopGoPickProps {
  cards: StopGoHandCardView[]
  // Share of the choice clock left
  clock: number
  isSaving: boolean
  lead: string
  hint: string
  action: string
  onPick: (id: string) => void
}

/**
 * Offered cards side by side
 * @param {StopGoPickProps} props - Choice
 * @return {JSX.Element}
 */

export const StopGoPick = ({
  cards,
  clock,
  isSaving,
  lead,
  hint,
  action,
  onPick,
}: StopGoPickProps) => (
  <div className={STOPGO_HAND.offer} role="dialog" aria-label={lead}>
    <span className={STOPGO_HAND.offerLead}>{lead}</span>
    <p>{hint}</p>
    <div className={STOPGO_HAND.offerRow}>
      {cards.map((card) => (
        <StopGoCard
          key={card.id}
          cardKey={card.key}
          isPlayable={!isSaving}
          onChoose={() => onPick(card.id)}
        >
          <span className={STOPGO_HAND.action}>{action}</span>
        </StopGoCard>
      ))}
    </div>
    <span className={STOPGO_HAND.offerClock} style={{ '--left': clock } as CSSProperties} />
  </div>
)
