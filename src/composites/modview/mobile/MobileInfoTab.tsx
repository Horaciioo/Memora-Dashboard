'use client'

import { MobileDirectivesBox } from '@/composites/modview/mobile/MobileDirectivesBox'
import { PinnedBar } from '@/composites/modview/chat/PinnedBar'
import { PollBar } from '@/composites/modview/votes/PollBar'
import { PredictionBar } from '@/composites/modview/votes/PredictionBar'
import type { ActRunner, GateCheck } from '@/composites/modview/types'
import { MODVIEW_MOBILE_COPY as COPY } from '@/declarations/modview/mobile'
import { cn } from '@/utils/classnames'
import { MODVIEW_MOBILE } from '@/declarations/ui/variants'
import type { ModViewState } from '@/types/live/modview'

export interface MobileInfoTabProps {
  state: ModViewState
  gate: GateCheck
  onAct: ActRunner
  // Directives need a live
  liveId?: string
  canDirect: boolean
}

/**
 * Chat extras pin polls predictions
 * @param {MobileInfoTabProps} props - Tab props
 * @return {JSX.Element}
 */

export const MobileInfoTab = ({ state, gate, onAct, liveId, canDirect }: MobileInfoTabProps) => (
  <div className={cn(MODVIEW_MOBILE.scroll, MODVIEW_MOBILE.scrollEven)}>
    <MobileDirectivesBox liveId={liveId} canAdd={canDirect} />
    <section className={MODVIEW_MOBILE.box}>
      <h2 className={MODVIEW_MOBILE.boxTitle}>{COPY.pinned}</h2>
      {state.pinned ? (
        <PinnedBar key={state.pinned.messageId} pin={state.pinned} gate={gate} onAct={onAct} />
      ) : (
        <p className={MODVIEW_MOBILE.boxEmpty}>{COPY.noPinned}</p>
      )}
    </section>
    <section className={MODVIEW_MOBILE.box}>
      <h2 className={MODVIEW_MOBILE.boxTitle}>{COPY.polls}</h2>
      {state.poll ? (
        <PollBar key={state.poll.id} poll={state.poll} gate={gate} onAct={onAct} />
      ) : (
        <p className={MODVIEW_MOBILE.boxEmpty}>{COPY.noPoll}</p>
      )}
    </section>
    <section className={MODVIEW_MOBILE.box}>
      <h2 className={MODVIEW_MOBILE.boxTitle}>{COPY.predictions}</h2>
      {state.prediction ? (
        <PredictionBar
          key={state.prediction.id}
          prediction={state.prediction}
          gate={gate}
          onAct={onAct}
        />
      ) : (
        <p className={MODVIEW_MOBILE.boxEmpty}>{COPY.noPrediction}</p>
      )}
    </section>
  </div>
)
