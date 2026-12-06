'use client'

import { useState } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { MaturityTag } from '@/components/elements/display/MaturityTag'
import { Input } from '@/components/elements/forms/inputs/Input'
import { Dialog } from '@/components/structures/overlays/Dialog'
import { VoteAnswers, VoteDurations } from '@/composites/modview/votes/VoteFields'
import { MODVIEW_PREDICTION_COPY as COPY, MODVIEW_VOTE_COPY } from '@/declarations/modview/copy'
import { PREDICTION_DURATIONS, PREDICTION_LIMITS } from '@/declarations/modview/votes/predictions'
import { MODVIEW_POLL } from '@/declarations/ui/variants'
import type { ModViewIntent } from '@/types/live/modview'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'

export interface PredictionDialogProps {
  onStart: (intent: Extract<ModViewIntent, { kind: 'prediction' }>) => void
  onClose: () => void
}

/**
 * Centred form opened by /prediction
 * @param {(intent) => void} onStart - Launch handler
 * @param {() => void} onClose - Dismiss handler
 * @return {JSX.Element}
 */

export const PredictionDialog = ({ onStart, onClose }: PredictionDialogProps) => {
  const [title, setTitle] = useState('')
  const [outcomes, setOutcomes] = useState<string[]>(
    Array.from({ length: PREDICTION_LIMITS.minOutcomes }, () => '')
  )
  const [seconds, setSeconds] = useState(LIVE_SETTINGS.predictionDefaultSeconds)

  const filled = outcomes.map((outcome) => outcome.trim()).filter(Boolean)
  const canStart = title.trim() !== '' && filled.length >= PREDICTION_LIMITS.minOutcomes

  const start = () => {
    if (!canStart) return
    onStart({ kind: 'prediction', title: title.trim(), outcomes: filled, seconds })
    onClose()
  }

  return (
    <Dialog
      open
      onClose={onClose}
      title={COPY.createTitle}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {MODVIEW_VOTE_COPY.cancel}
          </Button>
          <Button variant="primary" disabled={!canStart} onClick={start}>
            {COPY.start}
          </Button>
        </>
      }
    >
      <div className={MODVIEW_POLL.form}>
        <span>
          <MaturityTag maturity="beta" compact interactive={false} />
        </span>
        <label className={MODVIEW_POLL.field}>
          <span className={MODVIEW_POLL.label}>{COPY.question}</span>
          <Input
            autoFocus
            value={title}
            maxLength={PREDICTION_LIMITS.titleLength}
            placeholder={COPY.questionPlaceholder}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>

        <VoteAnswers
          label={COPY.outcomes}
          fieldName={COPY.outcome}
          addLabel={COPY.addOutcome}
          answers={outcomes}
          bounds={{
            min: PREDICTION_LIMITS.minOutcomes,
            max: PREDICTION_LIMITS.maxOutcomes,
            length: PREDICTION_LIMITS.outcomeLength,
          }}
          onChange={setOutcomes}
        />

        <VoteDurations
          label={COPY.duration}
          options={PREDICTION_DURATIONS}
          seconds={seconds}
          onPick={setSeconds}
        />
      </div>
    </Dialog>
  )
}
