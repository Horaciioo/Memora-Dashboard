'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { BrainMark } from '@/components/elements/display/marks/BrainMark'
import { RecapAgenda } from '@/composites/intelligence/RecapAgenda'
import { HistoryBar } from '@/composites/intelligence/history/HistoryBar'
import { IntelligenceComposer } from '@/composites/intelligence/IntelligenceComposer'
import { IntelligenceStarters } from '@/composites/intelligence/IntelligenceStarters'
import { AssistantThread } from '@/composites/search/assistant/chat/AssistantThread'
import { useFitHeight } from '@/core/hooks/interaction/layout/measure/useFitHeight'
import { useFollowNewest } from '@/core/hooks/interaction/scenes/useFollowNewest'
import { useConversationHistory } from '@/core/hooks/data/system/useConversationHistory'
import { useAssistantChat } from '@/core/hooks/data/system/useAssistantChat'
import { cn } from '@/utils/classnames'
import { useAssistantDock } from '@/core/store/assistantDock'
import { HISTORY_COPY } from '@/declarations/intelligence/history'
import { ASSISTANT_STYLES, HISTORY_STYLES, INTELLIGENCE_STYLES } from '@/declarations/ui/variants'

export interface IntelligenceHeroProps {
  title: string
  // No device hears Memora
  needsApp: boolean
}

/**
 * Greeting & composer of Memora Intelligence
 * @param {string} title - Greeting of the day
 * @param {boolean} needsApp - App still missing
 * @return {JSX.Element}
 */

export const IntelligenceHero = ({ title, needsApp }: IntelligenceHeroProps) => {
  const router = useRouter()
  const chat = useAssistantChat((href) => router.push(href))
  const history = useConversationHistory(chat)
  const thread = useRef<HTMLDivElement>(null)
  const hero = useRef<HTMLDivElement>(null)
  const isTalking = chat.turns.length > 0
  // Composer ends at window bottom
  const fitted = useFitHeight(hero, isTalking, true)
  useFollowNewest(thread, isTalking)

  // Words asked from elsewhere
  const pending = useAssistantDock((state) => state.pending)
  useEffect(() => {
    if (!pending) return

    useAssistantDock.getState().takePending()
    if (history.isArchived) history.fresh()
    chat.start(pending)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending])

  // Talk handed over starts here
  const carried = useAssistantDock((state) => state.carried)
  useEffect(() => {
    if (!carried) return

    const focus = useAssistantDock.getState().takeCarried()
    if (!focus) return

    if (history.isArchived) history.fresh()
    chat.guide(focus.scenario, focus.entry, focus.data)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carried])

  return (
    <div
      ref={hero}
      style={
        fitted
          ? ({
              height: fitted.height,
              marginTop: -fitted.bleed,
              '--bleed': `${fitted.bleed}px`,
            } as CSSProperties)
          : undefined
      }
      data-talking={isTalking || undefined}
      className={cn(
        INTELLIGENCE_STYLES.hero,
        isTalking ? INTELLIGENCE_STYLES.heroChat : INTELLIGENCE_STYLES.heroIdle
      )}
    >
      {!isTalking && (
        <h1 className={INTELLIGENCE_STYLES.title}>
          <BrainMark className={INTELLIGENCE_STYLES.titleMark} />
          {title}
        </h1>
      )}
      {isTalking && (
        <RecapAgenda onPick={(chapter) => chat.guide('recap', 'chapter', { chapter })} />
      )}
      {isTalking && (
        <div ref={thread} className={INTELLIGENCE_STYLES.thread}>
          <div className={INTELLIGENCE_STYLES.column} data-reading>
            <AssistantThread
              key={history.id}
              chat={chat}
              isClosed={history.isArchived}
              onSuggestion={(text) => chat.start(text)}
            />
          </div>
        </div>
      )}
      <div className={INTELLIGENCE_STYLES.dockWrap}>
        {history.isArchived ? (
          <div className={HISTORY_STYLES.closed} role="status">
            <p>{HISTORY_COPY.closed}</p>
            <Button className={ASSISTANT_STYLES.reply} variant="primary" onClick={history.fresh}>
              {HISTORY_COPY.fresh}
            </Button>
          </div>
        ) : (
          <IntelligenceComposer onSend={(text) => chat.start(text)} />
        )}
      </div>
      {!isTalking && <IntelligenceStarters needsApp={needsApp} tell={chat.guide} />}
      <HistoryBar history={history} />
    </div>
  )
}
