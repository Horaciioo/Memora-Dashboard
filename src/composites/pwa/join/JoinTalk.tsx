'use client'

import { Fragment, useEffect, useRef } from 'react'

import { MemoraTurn } from '@/composites/search/assistant/chat/MemoraTurn'
import { JoinAnswers } from '@/composites/pwa/join/JoinAnswers'
import { useFitHeight } from '@/core/hooks/interaction/layout/measure/useFitHeight'
import { useJoinTalk } from '@/core/hooks/pwa'
import { JOIN_COPY, JOIN_LINES, JOIN_STEPS, JOIN_STEP_OF } from '@/declarations/pwa/join'
import type { JoinStage } from '@/declarations/pwa/join'
import { JOIN_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface JoinTalkProps {
  isSignedIn: boolean
  publicKey: string | null
  // Inside the dashboard frame
  isEmbedded?: boolean
}

/**
 * Install talk with Memora, steps beside it
 * @param {boolean} isSignedIn - Session held
 * @param {string | null} publicKey - Push key
 * @param {boolean} [isEmbedded] - Inside the dashboard
 * @return {JSX.Element}
 */

export const JoinTalk = ({ isSignedIn, publicKey, isEmbedded = false }: JoinTalkProps) => {
  const frame = useRef<HTMLDivElement>(null)
  const fit = useFitHeight(frame, isEmbedded)
  const talk = useJoinTalk(isSignedIn, publicKey)
  const end = useRef<HTMLDivElement>(null)
  const current = talk.stage ? JOIN_STEP_OF[talk.stage] : 0

  // Thread rests on its last turn
  useEffect(() => {
    // Newer browsers return a promise
    end.current?.scrollIntoView({ block: 'end' })
  }, [talk.stage])

  const said = (stage: JoinStage, key: number, isLast: boolean) =>
    JOIN_LINES[stage].map((line, index) => (
      <MemoraTurn key={`${key}-${line}`} text={line} isFollow={index > 0}>
        {isLast && index === JOIN_LINES[stage].length - 1 && (
          <JoinAnswers talk={talk} canPostpone={isEmbedded} />
        )}
      </MemoraTurn>
    ))

  return (
    <div
      ref={frame}
      className={isEmbedded ? JOIN_STYLES.embedded : JOIN_STYLES.page}
      style={fit ? { height: fit.height } : undefined}
    >
      <h1 className="sr-only">{JOIN_COPY.title}</h1>
      <ol className={JOIN_STYLES.steps} aria-label={JOIN_COPY.steps}>
        {JOIN_STEPS.map((step, index) => (
          <li
            key={step}
            aria-current={current === index ? 'step' : undefined}
            className={cn(
              JOIN_STYLES.step,
              current === index && JOIN_STYLES.stepCurrent,
              current > index && JOIN_STYLES.stepDone
            )}
          >
            {step}
          </li>
        ))}
      </ol>
      <div className={JOIN_STYLES.thread} role="log" aria-live="polite">
        <div className={JOIN_STYLES.column}>
          {talk.history.map((exchange, key) => (
            <Fragment key={`${key}-${exchange.stage}`}>
              {said(exchange.stage, key, false)}
              <p className={JOIN_STYLES.mine}>{exchange.answer}</p>
            </Fragment>
          ))}
          {talk.stage && said(talk.stage, talk.history.length, true)}
          <div ref={end} />
        </div>
      </div>
    </div>
  )
}
