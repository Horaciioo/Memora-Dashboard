'use client'

import { useEffect, useState, type ReactNode } from 'react'

import { FoldToggle } from '@/composites/modview/layout/FoldToggle'
import { voteClock, voteTimeLeft } from '@/core/lib/modview/votes/poll'
import { MODVIEW_VOTE_COPY } from '@/declarations/modview/copy'
import type { LucideIcon } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_POLL } from '@/declarations/ui/variants'
import { SECOND_MS } from '@/utils/constants/time'

export interface VoteBannerProps {
  icon: LucideIcon
  // Names the banner
  label: string
  heading: string
  startedBy: string | null
  title: string
  // Time still counting, none once closed
  window: { startedAt: string; endsAt: string } | null
  // Said on the left of the foot
  total: string
  // Said on the right once closed
  closed: string
  action?: ReactNode
  children: ReactNode
}

/**
 * Frame of a vote above the chat: time, author, answers and totals
 * @param {VoteBannerProps} props - Banner
 * @return {JSX.Element}
 */

export const VoteBanner = (props: VoteBannerProps) => {
  const { icon: Icon, window: open } = props
  const [isFolded, setFolded] = useState(false)
  const [now, setNow] = useState(() => Date.now())
  const isCounting = open !== null

  useEffect(() => {
    if (!isCounting) return
    const timer = setInterval(() => setNow(Date.now()), SECOND_MS)

    return () => clearInterval(timer)
  }, [isCounting])

  const author = props.startedBy
    ? MODVIEW_VOTE_COPY.startedBy.replace('{name}', props.startedBy)
    : MODVIEW_VOTE_COPY.startedOnTwitch
  const left = open ? voteTimeLeft(open.startedAt, open.endsAt, now) : 0

  return (
    <aside className={MODVIEW_POLL.root} aria-label={props.label}>
      <div className={MODVIEW_POLL.timer}>
        <div className={MODVIEW_POLL.timerFill} style={{ width: `${left * 100}%` }} />
      </div>

      <div className={MODVIEW_POLL.body}>
        <p className={MODVIEW_POLL.head}>
          <Icon className={MODVIEW_POLL.headIcon} aria-hidden="true" />
          <span className={MODVIEW_POLL.headText}>{`${props.heading} ${author}`}</span>
          <span className={MODVIEW_POLL.tools}>
            {props.action}
            <FoldToggle isFolded={isFolded} onToggle={() => setFolded(!isFolded)} />
          </span>
        </p>

        <p className={isFolded ? MODVIEW_POLL.questionFolded : MODVIEW_POLL.question}>
          {props.title}
        </p>

        {!isFolded && props.children}

        <p className={MODVIEW_POLL.foot}>
          <span>{props.total}</span>
          <span>
            {open
              ? MODVIEW_VOTE_COPY.left.replace('{clock}', voteClock(open.endsAt, now))
              : props.closed}
          </span>
        </p>
      </div>
    </aside>
  )
}
