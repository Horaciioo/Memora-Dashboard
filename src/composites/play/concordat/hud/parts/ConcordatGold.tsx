import { ConcordatCoin } from '@/composites/play/concordat/hud/parts/ConcordatCoin'
import { compactFigure } from '@/core/lib/play/concordat/view/ranking'
import { CONCORDAT_HUD_COPY } from '@/declarations/play/concordat/hudCopy'

export interface ConcordatGoldProps {
  amount: number
  // Shown before the figure
  prefix?: string
  className?: string
}

/**
 * Gold amount
 * @param {ConcordatGoldProps} props - Amount
 * @return {JSX.Element}
 */

export const ConcordatGold = ({ amount, prefix = '', className }: ConcordatGoldProps) => (
  <span className={className ?? 'inline-flex items-center gap-1 tabular-nums'}>
    {prefix}
    {compactFigure(amount)}
    <ConcordatCoin title={CONCORDAT_HUD_COPY.gold} />
  </span>
)
