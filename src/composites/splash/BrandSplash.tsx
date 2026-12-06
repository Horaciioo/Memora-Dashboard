'use client'

import Image from 'next/image'
import type { CSSProperties } from 'react'

import { SantaSleigh, Snowfall, useChristmas } from '@/composites/season/christmas'
import { useSplash } from '@/core/hooks/interaction/layout/useSplash'
import { BRAIN_PIECES, BRAIN_RATIO, BRAIN_REACH } from '@/declarations/ui/decor/brain'
import { SEASON_SETTINGS } from '@/declarations/configurations/settings/season'
import { SPLASH } from '@/declarations/ui/blocks'
import { CHRISTMAS } from '@/declarations/ui/blocks/shell/layout/christmas'

/**
 * Brand screen lobes locking
 * @return {JSX.Element | null}
 */

export const BrandSplash = () => {
  const { phase, skip } = useSplash()
  const isFestive = useChristmas()

  if (phase === 'done') return null

  return (
    <div
      className={SPLASH.overlay}
      data-phase={phase}
      data-season={isFestive ? 'christmas' : undefined}
      aria-hidden="true"
      onClick={skip}
    >
      <div className={SPLASH.ground}>
        <span />
        <span />
      </div>
      {isFestive && <SantaSleigh />}
      <div className={SPLASH.stage}>
        <span className={SPLASH.halo} />
        <div className={SPLASH.brain} style={{ aspectRatio: BRAIN_RATIO }}>
          {BRAIN_PIECES.map((piece, index) => (
            <span
              key={piece.src}
              className={SPLASH.piece}
              style={
                {
                  '--x': BRAIN_REACH[index].x,
                  '--y': BRAIN_REACH[index].y,
                  '--o': BRAIN_REACH[index].order,
                  left: `${piece.left}%`,
                  top: `${piece.top}%`,
                  width: `${piece.width}%`,
                  height: `${piece.height}%`,
                } as CSSProperties
              }
            >
              <Image src={piece.src} alt="" fill unoptimized priority sizes="50vw" />
            </span>
          ))}
        </div>
      </div>
      {isFestive && (
        <Snowfall
          count={SEASON_SETTINGS.splashFlakes}
          className={CHRISTMAS.snow}
          flakeClassName={CHRISTMAS.flake}
        />
      )}
    </div>
  )
}
