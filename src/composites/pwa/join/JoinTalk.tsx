'use client'

import { Fragment, useRef } from 'react'

import { MemoraTurn } from '@/composites/search/assistant/chat/MemoraTurn'
import { StepTimeline } from '@/composites/search/assistant/timeline/StepTimeline'
import { JoinAnswers } from '@/composites/pwa/join/JoinAnswers'
import { InstallScreens } from '@/composites/pwa/join/guide/InstallScreens'
import { useFitHeight } from '@/core/hooks/interaction/layout/measure/useFitHeight'
import { useFollowNewest } from '@/core/hooks/interaction/scenes/useFollowNewest'
import { useJoinTalk } from '@/core/hooks/pwa'
import { queueDelays } from '@/core/lib/assistant/writingQueue'
import { guideOf } from '@/declarations/pwa/guides'
import { JOIN_COPY, JOIN_LINES, JOIN_STEPS, JOIN_STEP_OF } from '@/declarations/pwa/join'
import type { JoinStage } from '@/declarations/pwa/join'
import { JOIN_STYLES } from '@/declarations/ui/variants'

export interface JoinTalkProps {
  isSignedIn: boolean
  publicKey: string | null
  // Inside the dashboard frame
  isEmbedded?: boolean
}

/**
 * Install talk with steps
 * @param {boolean} isSignedIn - Session held
 * @param {string | null} publicKey - Push key
 * @param {boolean} [isEmbedded] - Inside the dashboard
 * @return {JSX.Element}
 */

export const JoinTalk = ({ isSignedIn, publicKey, isEmbedded = false }: JoinTalkProps) => {
  const frame = useRef<HTMLDivElement>(null)
  const fit = useFitHeight(frame, isEmbedded)
  const talk = useJoinTalk(isSignedIn, publicKey)
  const thread = useRef<HTMLDivElement>(null)
  const current = talk.stage ? JOIN_STEP_OF[talk.stage] : 0

  useFollowNewest(thread, Boolean(talk.stage))

  const said = (stage: JoinStage, key: number, isLast: boolean) => {
    const guide = guideOf(stage, talk.device)
    const lines = guide?.lines ?? JOIN_LINES[stage]
    const delays = queueDelays(lines)

    return lines.map((line, index) => (
      <MemoraTurn
        key={`${key}-${line}`}
        text={line}
        isFollow={index > 0}
        isPast={!isLast}
        delayMs={delays[index]}
      >
        {index === lines.length - 1 && (
          <>
            {guide && <InstallScreens guide={guide} />}
            {isLast && <JoinAnswers talk={talk} canPostpone={isEmbedded} />}
          </>
        )}
      </MemoraTurn>
    ))
  }

  return (
    <div
      ref={frame}
      className={isEmbedded ? JOIN_STYLES.embedded : JOIN_STYLES.page}
      style={fit ? { height: fit.height } : undefined}
    >
      <h1 className="sr-only">{JOIN_COPY.title}</h1>
      <StepTimeline
        label={JOIN_COPY.steps}
        steps={JOIN_STEPS.map((step, index) => ({
          key: step,
          label: step,
          isCurrent: current === index,
          isDone: current > index,
        }))}
      />
      <div ref={thread} className={JOIN_STYLES.thread} role="log" aria-live="polite">
        <div className={JOIN_STYLES.column}>
          {talk.history.map((exchange, key) => (
            <Fragment key={`${key}-${exchange.stage}`}>
              {said(exchange.stage, key, false)}
              <p className={JOIN_STYLES.mine}>{exchange.answer}</p>
            </Fragment>
          ))}
          {talk.stage && said(talk.stage, talk.history.length, true)}
        </div>
      </div>
    </div>
  )
}
