'use client'

import { useState } from 'react'

import { PredictionControls } from '@/composites/modview/votes/PredictionControls'
import type { PredictionStep } from '@/composites/modview/votes/PredictionControls'
import { PredictionOutcomes } from '@/composites/modview/votes/PredictionOutcomes'
import type { ActRunner, GateCheck } from '@/composites/modview/types'
import { VoteBanner } from '@/composites/modview/votes/VoteBanner'
import { isPredictionOpen } from '@/core/lib/modview/votes/prediction'
import { MODVIEW_PREDICTION_COPY as COPY } from '@/declarations/modview/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import type { LivePrediction } from '@/types/live/modview'
import { countOf } from '@/utils/format/domains/modview'

// Heading and closing words per status
const WORDS: Record<LivePrediction['status'], { heading: string; closed: string }> = {
  active: { heading: COPY.title, closed: COPY.waiting },
  locked: { heading: COPY.locked, closed: COPY.waiting },
  resolved: { heading: COPY.resolved, closed: COPY.paid },
  canceled: { heading: COPY.canceled, closed: COPY.refunded },
}

export interface PredictionBarProps {
  prediction: LivePrediction
  gate: GateCheck
  onAct: ActRunner
}

/**
 * Prediction above the chat, closed and resolved from the same banner
 * @param {PredictionBarProps} props - Banner
 * @return {JSX.Element}
 */

export const PredictionBar = ({ prediction, gate, onAct }: PredictionBarProps) => {
  const [step, setStep] = useState<PredictionStep>({ at: 'rest' })
  const { status, id } = prediction
  const players = prediction.outcomes.reduce((sum, outcome) => sum + outcome.users, 0)
  const canManage =
    isPredictionOpen(prediction) &&
    gate({ kind: 'predictionEnd', predictionId: id, status: 'CANCELED' }).allowed

  return (
    <VoteBanner
      icon={ICONS.modPrediction}
      label={COPY.title}
      heading={WORDS[status].heading}
      startedBy={prediction.startedBy}
      title={prediction.title}
      window={
        status === 'active' ? { startedAt: prediction.startedAt, endsAt: prediction.locksAt } : null
      }
      total={countOf(players, COPY.voter, COPY.voters)}
      closed={WORDS[status].closed}
    >
      <PredictionOutcomes
        prediction={prediction}
        onPick={
          canManage && step.at === 'pick'
            ? (winnerId) => setStep({ at: 'winner', winnerId })
            : undefined
        }
      />
      {canManage && (
        // A new status starts its controls over
        <PredictionControls
          key={status}
          prediction={prediction}
          step={step}
          onStep={setStep}
          onAct={onAct}
        />
      )}
    </VoteBanner>
  )
}
