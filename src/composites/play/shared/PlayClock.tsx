'use client'

import { useState } from 'react'
import type { CSSProperties } from 'react'

/**
 * Bar draining over a round
 * @param {Object} props - Clock
 * @param {Date | string} props.startsAt - Round opening
 * @param {Date | string} props.endsAt - Round end
 * @param {number} props.now - Server now at the mount
 * @param {string} props.track - Track classes
 * @param {string} props.bar - Bar classes
 * @return {JSX.Element}
 */

export const PlayClock = ({
  startsAt,
  endsAt,
  now,
  track,
  bar,
}: {
  startsAt: Date | string
  endsAt: Date | string
  now: number
  track: string
  bar: string
}) => {
  const [style] = useState(() => {
    const start = new Date(startsAt).getTime()
    const end = new Date(endsAt).getTime()
    const left = Math.max(0, end - Math.max(now, start))

    return {
      '--wait': `${Math.max(0, start - now)}ms`,
      '--left': `${left}ms`,
      '--from': left / Math.max(1, end - start),
    } as CSSProperties
  })

  return (
    <div className={track} role="presentation">
      <div className={bar} style={style} />
    </div>
  )
}
