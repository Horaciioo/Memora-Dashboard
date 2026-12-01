import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { railIcon } from '@/declarations/ui/glyphs/railIcons'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'

// Buttons stepping the period
const STEPS = [
  { amount: -1, title: CALENDAR_COPY.previous, Icon: railIcon('back') },
  { amount: 1, title: CALENDAR_COPY.next, Icon: railIcon('forward') },
]

export interface CalendarStepsProps {
  onStep: (amount: number) => void
}

/**
 * Arrows browsing the periods
 * @param {(amount: number) => void} onStep - Steps to move
 * @return {JSX.Element}
 */

export const CalendarSteps = ({ onStep }: CalendarStepsProps) => (
  <>
    {STEPS.map(({ amount, title, Icon }) => (
      <button
        key={amount}
        type="button"
        title={title}
        aria-label={title}
        className={CALENDAR_STYLES.step}
        onClick={() => onStep(amount)}
      >
        <Icon className={CALENDAR_STYLES.stepIcon} aria-hidden="true" />
      </button>
    ))}
  </>
)
