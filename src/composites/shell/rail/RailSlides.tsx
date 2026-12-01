import type { ReactNode } from 'react'
import { LEFT_SIDEBAR } from '@/declarations/ui/blocks'

export interface RailSlidesProps {
  // Pane on screen
  index: number
  panes: ReactNode[]
}

/**
 * Rail panes side by side
 * @param {number} index - Pane on screen
 * @param {ReactNode[]} panes - Panes
 * @return {JSX.Element}
 */

export const RailSlides = ({ index, panes }: RailSlidesProps) => (
  <div className={LEFT_SIDEBAR.slides}>
    <div
      className={LEFT_SIDEBAR.slidesStrip}
      style={{
        width: `${panes.length * 100}%`,
        transform: `translateX(-${(index * 100) / panes.length}%)`,
      }}
    >
      {panes.map((pane, at) => (
        <div key={at} className={LEFT_SIDEBAR.slidesPane} inert={at !== index}>
          {pane}
        </div>
      ))}
    </div>
  </div>
)
