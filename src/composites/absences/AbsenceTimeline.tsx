import type { CSSProperties } from 'react'

import { ABSENCE_COPY } from '@/declarations/absences/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { ABSENCE_WIZARD } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

// Half the height of a chip
const CHIP_REACH = '1.25rem'

// One chip, placed down the rail in percent
export interface AbsenceTimelineStep {
  number: number
  label: string
  top: number
}

export interface AbsenceTimelineProps {
  steps: readonly AbsenceTimelineStep[]
  // Current step, the last one is the thanks
  step: number
}

/**
 * Chips and dashed runs of a declaration
 * @param {AbsenceTimelineProps} props - Steps and the current one
 * @return {JSX.Element}
 */

export const AbsenceTimeline = ({ steps, step }: AbsenceTimelineProps) => {
  const Tick = ICONS.picked
  const isFinished = step === steps.length

  return (
    <ol className={ABSENCE_WIZARD.timeline} aria-label={ABSENCE_COPY.timeline}>
      {steps.slice(0, -1).map((item, index) => (
        <li
          key={`rail-${item.number}`}
          role="presentation"
          aria-hidden="true"
          className={cn(
            ABSENCE_WIZARD.rail,
            (step > item.number || isFinished) && ABSENCE_WIZARD.railDone
          )}
          style={{
            top: `calc(${item.top}% + ${CHIP_REACH})`,
            height: `calc(${steps[index + 1]!.top - item.top}% - ${CHIP_REACH} * 2)`,
          }}
        />
      ))}
      {steps.map((item) => {
        const isDone = step > item.number || isFinished
        const isCurrent = step === item.number && !isFinished

        return (
          <li
            key={item.number}
            className={ABSENCE_WIZARD.step}
            style={{ '--step-top': `${item.top}%` } as CSSProperties}
            aria-current={isCurrent ? 'step' : undefined}
          >
            <span
              className={cn(
                ABSENCE_WIZARD.chip,
                isDone
                  ? ABSENCE_WIZARD.chipDone
                  : isCurrent
                    ? ABSENCE_WIZARD.chipCurrent
                    : ABSENCE_WIZARD.chipTodo
              )}
            >
              {isDone ? (
                <Tick className={ABSENCE_WIZARD.chipGlyph} aria-hidden="true" />
              ) : (
                item.number
              )}
            </span>
            <span className="sr-only">{item.label}</span>
          </li>
        )
      })}
    </ol>
  )
}
