import type { CSSProperties } from 'react'

import { SEASON_SETTINGS } from '@/declarations/configurations/settings/season'

/**
 * Stable spread without randomness
 * @param {number} index - Flake position
 * @param {number} seed - Property salt
 * @return {number} - Share of one
 */

const spread = (index: number, seed: number): number => ((index + 1) * seed) % 1

const between = (share: number, min: number, max: number) => min + share * (max - min)

// Near flakes fall faster
const flakeStyles = (index: number, isCrystal: boolean) => {
  const settings = SEASON_SETTINGS
  const depth = spread(index, Math.SQRT2)
  const size = isCrystal
    ? between(depth, settings.crystalMinPx, settings.crystalMaxPx)
    : between(depth, settings.flakeMinPx, settings.flakeMaxPx)
  const fall = Math.round(between(1 - depth, settings.fallMinMs, settings.fallMaxMs))
  const sway = Math.round(between(spread(index, Math.E), settings.swayMinMs, settings.swayMaxMs))
  const drift = between(spread(index, Math.SQRT1_2), -settings.driftMaxPx, settings.driftMaxPx)

  return {
    track: {
      left: `${between(spread(index, Math.PI), 0, 100)}%`,
      animationDuration: `${fall}ms`,
      animationDelay: `-${Math.round(spread(index, Math.LN10) * fall)}ms`,
      '--drift': `${Math.round(drift)}px`,
    } as CSSProperties,
    shape: {
      width: size,
      height: size,
      opacity: between(depth, 0.45, 1),
      animationDuration: `${sway}ms`,
      animationDelay: `-${Math.round(spread(index, Math.LN2) * sway)}ms`,
    } as CSSProperties,
  }
}

export interface SnowfallProps {
  count: number
  className: string
  flakeClassName: string
}

/**
 * Falling snow layer
 * @param {number} count - Flakes drawn
 * @param {string} className - Layer classes
 * @param {string} flakeClassName - Flake classes
 * @return {JSX.Element}
 */

export const Snowfall = ({ count, className, flakeClassName }: SnowfallProps) => (
  <div className={className} aria-hidden="true">
    {Array.from({ length: count }, (_, index) => {
      const isCrystal = index % SEASON_SETTINGS.crystalEvery === 0
      const { track, shape } = flakeStyles(index, isCrystal)

      return (
        <span key={index} className={flakeClassName} style={track}>
          <i data-shape={isCrystal ? (index % 2 ? 'star' : 'fern') : 'dot'} style={shape} />
        </span>
      )
    })}
  </div>
)
