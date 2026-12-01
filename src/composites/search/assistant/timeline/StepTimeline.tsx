import { TIMELINE_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface TimelineStep {
  key: string
  label: string
  isCurrent: boolean
  isDone: boolean
  // Clickable steps only
  onPick?: () => void
}

export interface StepTimelineProps {
  label: string
  steps: TimelineStep[]
}

/**
 * Numbered steps joined by dashes
 * @param {string} label - Spoken name
 * @param {TimelineStep[]} steps - In order
 * @return {JSX.Element}
 */

export const StepTimeline = ({ label, steps }: StepTimelineProps) => (
  <ol className={TIMELINE_STYLES.list} aria-label={label}>
    {steps.map((step, index) => {
      const content = (
        <>
          <span
            className={cn(
              TIMELINE_STYLES.number,
              step.isDone && TIMELINE_STYLES.numberDone,
              step.isCurrent && TIMELINE_STYLES.numberCurrent
            )}
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <span
            className={cn(TIMELINE_STYLES.label, step.isCurrent && TIMELINE_STYLES.labelCurrent)}
          >
            {step.label}
          </span>
        </>
      )

      return (
        <li
          key={step.key}
          aria-current={step.isCurrent ? 'step' : undefined}
          className={TIMELINE_STYLES.item}
        >
          {step.onPick ? (
            <button
              type="button"
              onClick={step.onPick}
              className={cn(TIMELINE_STYLES.step, TIMELINE_STYLES.button)}
            >
              {content}
            </button>
          ) : (
            <span className={TIMELINE_STYLES.step}>{content}</span>
          )}
        </li>
      )
    })}
  </ol>
)
