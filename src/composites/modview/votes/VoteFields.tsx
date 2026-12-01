'use client'

import { Input } from '@/components/elements/forms/inputs/Input'
import { MODVIEW_VOTE_COPY } from '@/declarations/modview/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_POLL } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'
import { MINUTE_SECONDS } from '@/utils/constants/time'

export interface VoteAnswersProps {
  label: string
  // Name of one field, holding {rank}
  fieldName: string
  addLabel: string
  answers: string[]
  bounds: { min: number; max: number; length: number }
  onChange: (answers: string[]) => void
}

/**
 * Answer fields of a poll or prediction, added and removed within bounds
 * @param {VoteAnswersProps} props - Fields
 * @return {JSX.Element}
 */

export const VoteAnswers = (props: VoteAnswersProps) => {
  const { label, fieldName, addLabel, answers, bounds, onChange } = props
  const CloseIcon = ICONS.close

  return (
    <div className={MODVIEW_POLL.field}>
      <span className={MODVIEW_POLL.label}>{label}</span>
      {answers.map((answer, index) => {
        const name = fieldName.replace('{rank}', String(index + 1))

        return (
          <div key={index} className={MODVIEW_POLL.choiceRow}>
            <Input
              value={answer}
              maxLength={bounds.length}
              aria-label={name}
              placeholder={name}
              onChange={(event) =>
                onChange(answers.map((old, at) => (at === index ? event.target.value : old)))
              }
            />
            {answers.length > bounds.min && (
              <button
                type="button"
                className={MODVIEW_POLL.fold}
                aria-label={MODVIEW_VOTE_COPY.removeChoice}
                title={MODVIEW_VOTE_COPY.removeChoice}
                onClick={() => onChange(answers.filter((_, at) => at !== index))}
              >
                <CloseIcon className={MODVIEW_POLL.foldIcon} aria-hidden="true" />
              </button>
            )}
          </div>
        )
      })}
      {answers.length < bounds.max && (
        <button
          type="button"
          className={MODVIEW_POLL.addChoice}
          onClick={() => onChange([...answers, ''])}
        >
          {addLabel}
        </button>
      )}
    </div>
  )
}

export interface VoteDurationsProps {
  label: string
  options: readonly number[]
  seconds: number
  onPick: (seconds: number) => void
}

// Seconds under a minute, minutes above
const durationName = (seconds: number): string =>
  seconds < MINUTE_SECONDS
    ? MODVIEW_VOTE_COPY.seconds.replace('{count}', String(seconds))
    : MODVIEW_VOTE_COPY.minutes.replace('{count}', String(seconds / MINUTE_SECONDS))

/**
 * Time a vote stays open
 * @param {VoteDurationsProps} props - Durations
 * @return {JSX.Element}
 */

export const VoteDurations = ({ label, options, seconds, onPick }: VoteDurationsProps) => (
  <div className={MODVIEW_POLL.field}>
    <span className={MODVIEW_POLL.label}>{label}</span>
    <div className={MODVIEW_POLL.durations}>
      {options.map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={value === seconds}
          className={cn(
            MODVIEW_POLL.duration,
            value === seconds ? MODVIEW_POLL.durationOn : MODVIEW_POLL.durationOff
          )}
          onClick={() => onPick(value)}
        >
          {durationName(value)}
        </button>
      ))}
    </div>
  </div>
)
