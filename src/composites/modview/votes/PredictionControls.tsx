'use client'

import { useState } from 'react'

import { Button } from '@/components/elements/actions/Button'
import type { ActRunner } from '@/composites/modview/types'
import { MODVIEW_PREDICTION_COPY as COPY, MODVIEW_VOTE_COPY } from '@/declarations/modview/copy'
import { MODVIEW_POLL } from '@/declarations/ui/variants'
import type { LivePrediction } from '@/types/live/modview'

/**
 * Step of the end of a prediction
 * @typedef {Object} PredictionStep
 */

export type PredictionStep =
  { at: 'rest' } | { at: 'pick' } | { at: 'winner'; winnerId: string } | { at: 'refund' }

export interface PredictionControlsProps {
  prediction: LivePrediction
  step: PredictionStep
  onStep: (step: PredictionStep) => void
  onAct: ActRunner
}

/**
 * Close, resolve or refund a prediction, the two last ones asked twice
 * @param {PredictionControlsProps} props - Controls
 * @return {JSX.Element}
 */

export const PredictionControls = (props: PredictionControlsProps) => {
  const { prediction, step, onStep, onAct } = props
  // One answer per confirmation
  const [isSent, setSent] = useState(false)
  const back = () => {
    setSent(false)
    onStep({ at: 'rest' })
  }

  if (step.at === 'winner' || step.at === 'refund') {
    const winner = prediction.outcomes.find(
      (outcome) => step.at === 'winner' && outcome.id === step.winnerId
    )
    const confirm = () => {
      setSent(true)
      onAct({
        kind: 'predictionEnd',
        predictionId: prediction.id,
        ...(step.at === 'winner'
          ? { status: 'RESOLVED', winnerId: step.winnerId }
          : { status: 'CANCELED' }),
      })
    }

    return (
      <div className={MODVIEW_POLL.confirm} role="alert">
        <p>{winner ? COPY.confirmWinner.replace('{outcome}', winner.title) : COPY.confirmRefund}</p>
        <div className={MODVIEW_POLL.actions}>
          <Button variant="ghost" onClick={back}>
            {COPY.back}
          </Button>
          <Button variant="primary" disabled={isSent} onClick={confirm}>
            {COPY.confirm}
          </Button>
        </div>
      </div>
    )
  }

  if (step.at === 'pick') {
    return (
      <div className={MODVIEW_POLL.actions}>
        <span className={MODVIEW_POLL.hint}>{COPY.pickHint}</span>
        <Button variant="ghost" onClick={back}>
          {MODVIEW_VOTE_COPY.cancel}
        </Button>
      </div>
    )
  }

  return (
    <div className={MODVIEW_POLL.actions}>
      <Button variant="ghost" onClick={() => onStep({ at: 'refund' })}>
        {COPY.refund}
      </Button>
      {prediction.status === 'active' ? (
        <Button
          variant="primary"
          onClick={() =>
            onAct({ kind: 'predictionEnd', predictionId: prediction.id, status: 'LOCKED' })
          }
        >
          {COPY.lock}
        </Button>
      ) : (
        <Button variant="primary" onClick={() => onStep({ at: 'pick' })}>
          {COPY.pick}
        </Button>
      )}
    </div>
  )
}
