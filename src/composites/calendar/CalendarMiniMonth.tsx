import { CALENDAR_COPY, WEEKDAY_LABELS } from '@/declarations/calendar/copy'
import { railIcon } from '@/declarations/ui/glyphs/railIcons'
import { CALENDAR_SIDEBAR } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'
import { periodLabel, shiftAnchor, unitGrid } from '@/utils/format/domains/calendar'
import type { CalendarUnit } from '@/utils/format/domains/calendar'

// Bare arrows either side of the month
const STEPS = [
  { amount: -1, title: CALENDAR_COPY.previous, Icon: railIcon('back') },
  { amount: 1, title: CALENDAR_COPY.next, Icon: railIcon('forward') },
]

export interface CalendarMiniMonthProps {
  cursor: string
  // Span on screen
  unit: CalendarUnit
  onPick: (dayKey: string) => void
  onCursor: (dayKey: string) => void
}

/**
 * The month of the cursor in miniature
 * @param {string} cursor - ISO day the grid is anchored on
 * @param {CalendarUnit} unit - Span on screen
 * @param {(dayKey: string) => void} onPick - Called with the chosen day, its Day view flips on and off
 * @param {(dayKey: string) => void} onCursor - Called with the day a month step lands on
 * @return {JSX.Element}
 */

export const CalendarMiniMonth = ({ cursor, unit, onPick, onCursor }: CalendarMiniMonthProps) => {
  // A month fills the whole panel
  const inRange = new Set(unit === 'month' ? [] : unitGrid(cursor, unit).map((day) => day.key))

  return (
    <div className={CALENDAR_SIDEBAR.mini}>
      <div className={CALENDAR_SIDEBAR.miniHead}>
        <span className={CALENDAR_SIDEBAR.miniTitle}>{periodLabel(cursor, 'month')}</span>
        <span className={CALENDAR_SIDEBAR.miniSteps}>
          {STEPS.map((step) => (
            <button
              key={step.amount}
              type="button"
              title={step.title}
              aria-label={step.title}
              onClick={() => onCursor(shiftAnchor(cursor, 'month', step.amount))}
              className={CALENDAR_SIDEBAR.miniStep}
            >
              <step.Icon className={CALENDAR_SIDEBAR.miniStepIcon} aria-hidden="true" />
            </button>
          ))}
        </span>
      </div>

      <div className={CALENDAR_SIDEBAR.miniGrid}>
        {WEEKDAY_LABELS.map((label) => (
          <span key={label} className={CALENDAR_SIDEBAR.miniWeekday}>
            {label[0]}
          </span>
        ))}
        {unitGrid(cursor, 'month').map((day) => (
          <button
            key={day.key}
            type="button"
            onClick={() => onPick(day.key)}
            className={cn(
              CALENDAR_SIDEBAR.miniDay,
              !day.isCurrentMonth && CALENDAR_SIDEBAR.miniDayOutside,
              inRange.has(day.key) && CALENDAR_SIDEBAR.miniDayInRange,
              day.key === cursor && CALENDAR_SIDEBAR.miniDayPicked,
              day.isToday && CALENDAR_SIDEBAR.miniDayToday
            )}
          >
            {day.dayOfMonth}
          </button>
        ))}
      </div>
    </div>
  )
}
