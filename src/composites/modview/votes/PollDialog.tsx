'use client'

import { useState } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { Input } from '@/components/elements/forms/inputs/Input'
import { Toggle } from '@/components/elements/forms/inputs/Toggle'
import { Dialog } from '@/components/structures/overlays/Dialog'
import { VoteAnswers, VoteDurations } from '@/composites/modview/votes/VoteFields'
import { MODVIEW_POLL_COPY, MODVIEW_VOTE_COPY } from '@/declarations/modview/copy'
import { POLL_DURATIONS, POLL_LIMITS } from '@/declarations/modview/votes/polls'
import { MODVIEW_POLL } from '@/declarations/ui/variants'
import type { ModViewIntent } from '@/types/live/modview'
import { MINUTE_SECONDS } from '@/utils/constants/time'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'

export interface PollDialogProps {
  onStart: (intent: Extract<ModViewIntent, { kind: 'poll' }>) => void
  onClose: () => void
}

/**
 * Centred form opened by /poll
 * @param {(intent) => void} onStart - Launch handler
 * @param {() => void} onClose - Dismiss handler
 * @return {JSX.Element}
 */

export const PollDialog = ({ onStart, onClose }: PollDialogProps) => {
  const [title, setTitle] = useState('')
  const [choices, setChoices] = useState<string[]>(
    Array.from({ length: POLL_LIMITS.minChoices }, () => '')
  )
  const [seconds, setSeconds] = useState(LIVE_SETTINGS.pollDefaultMinutes * MINUTE_SECONDS)
  const [hasPoints, setHasPoints] = useState(false)
  const [points, setPoints] = useState<number>(POLL_LIMITS.defaultPoints)

  const filled = choices.map((choice) => choice.trim()).filter(Boolean)
  const canStart = title.trim() !== '' && filled.length >= POLL_LIMITS.minChoices

  const start = () => {
    if (!canStart) return
    onStart({
      kind: 'poll',
      title: title.trim(),
      choices: filled,
      seconds,
      ...(hasPoints ? { points } : {}),
    })
    onClose()
  }

  return (
    <Dialog
      open
      onClose={onClose}
      title={MODVIEW_POLL_COPY.createTitle}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {MODVIEW_VOTE_COPY.cancel}
          </Button>
          <Button variant="primary" disabled={!canStart} onClick={start}>
            {MODVIEW_POLL_COPY.start}
          </Button>
        </>
      }
    >
      <div className={MODVIEW_POLL.form}>
        <label className={MODVIEW_POLL.field}>
          <span className={MODVIEW_POLL.label}>{MODVIEW_POLL_COPY.question}</span>
          <Input
            autoFocus
            value={title}
            maxLength={POLL_LIMITS.titleLength}
            placeholder={MODVIEW_POLL_COPY.questionPlaceholder}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>

        <VoteAnswers
          label={MODVIEW_POLL_COPY.choices}
          fieldName={MODVIEW_POLL_COPY.choice}
          addLabel={MODVIEW_POLL_COPY.addChoice}
          answers={choices}
          bounds={{
            min: POLL_LIMITS.minChoices,
            max: POLL_LIMITS.maxChoices,
            length: POLL_LIMITS.choiceLength,
          }}
          onChange={setChoices}
        />

        <VoteDurations
          label={MODVIEW_VOTE_COPY.duration}
          options={POLL_DURATIONS.map((value) => value * MINUTE_SECONDS)}
          seconds={seconds}
          onPick={setSeconds}
        />

        <div className={MODVIEW_POLL.pointsRow}>
          <span className={MODVIEW_POLL.pointsLabel}>{MODVIEW_POLL_COPY.points}</span>
          <Toggle
            bare
            checked={hasPoints}
            label={MODVIEW_POLL_COPY.points}
            onChange={setHasPoints}
          />
        </div>
        {hasPoints && (
          <label className={MODVIEW_POLL.field}>
            <span className={MODVIEW_POLL.label}>{MODVIEW_POLL_COPY.pointsCost}</span>
            <Input
              type="number"
              min={POLL_LIMITS.minPoints}
              max={POLL_LIMITS.maxPoints}
              value={points}
              onChange={(event) => setPoints(Number(event.target.value))}
            />
          </label>
        )}
      </div>
    </Dialog>
  )
}
