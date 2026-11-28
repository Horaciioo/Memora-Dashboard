import { CHRISTMAS_TREE } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

// Baubles hung on the tree
const BAUBLES = [
  { x: 10, y: 10.5, tone: CHRISTMAS_TREE.red },
  { x: 14.5, y: 13.5, tone: CHRISTMAS_TREE.gold },
  { x: 8.5, y: 16, tone: CHRISTMAS_TREE.gold },
  { x: 13.5, y: 17.5, tone: CHRISTMAS_TREE.red },
] as const

/**
 * Decorated Christmas tree in its own colours
 * @param {string} [className] - Size classes
 * @return {JSX.Element}
 */

export const ChristmasTree = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={cn(CHRISTMAS_TREE.root, className)} aria-hidden="true">
    <rect x="10.5" y="19" width="3" height="4" rx="0.8" className={CHRISTMAS_TREE.trunk} />
    <path
      d="M12 3.5 17 10h-2.2l4 5.2h-2.5l4.2 5.3H3.5l4.2-5.3H5.2l4-5.2H7Z"
      strokeLinejoin="round"
      strokeWidth="1"
      className={CHRISTMAS_TREE.leaves}
    />
    <path
      d="m12 .6 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3Z"
      className={CHRISTMAS_TREE.gold}
    />
    {BAUBLES.map((bauble) => (
      <circle
        key={`${bauble.x}-${bauble.y}`}
        cx={bauble.x}
        cy={bauble.y}
        r="1.2"
        className={bauble.tone}
      />
    ))}
  </svg>
)
