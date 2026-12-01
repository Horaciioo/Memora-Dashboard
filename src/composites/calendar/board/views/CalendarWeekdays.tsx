import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'
import { WEEKDAY_LABELS } from '@/declarations/calendar/copy'
import { cn } from '@/utils/classnames'
import { weekdayOf } from '@/utils/format/domains/calendar'

/**
 * Weekday header of the grid
 * @param {Object} props - Header
 * @param {CalendarBoardState} props.board - Board state
 * @return {JSX.Element}
 */

export const CalendarWeekdays = ({ board }: { board: CalendarBoardState }) => {
  const { isTimed, columns, period } = board

  return (
    <div
      className={cn(
        CALENDAR_STYLES.weekdays,
        isTimed ? cn(CALENDAR_STYLES.weekdaysTimed, columns) : CALENDAR_STYLES.weekdaysMonth
      )}
    >
      {isTimed ? (
        <>
          <span className={CALENDAR_STYLES.weekday} />
          {period.days.map((day) => (
            <span
              key={day.key}
              className={cn(CALENDAR_STYLES.weekday, CALENDAR_STYLES.weekdayHead)}
            >
              <span>{WEEKDAY_LABELS[weekdayOf(day.key)]}</span>
              <button
                type="button"
                onClick={() => period.openDay(day.key)}
                className={cn(
                  CALENDAR_STYLES.dayNumber,
                  CALENDAR_STYLES.dayNumberButton,
                  day.isToday && CALENDAR_STYLES.dayNumberToday
                )}
              >
                {day.dayOfMonth}
              </button>
            </span>
          ))}
        </>
      ) : (
        WEEKDAY_LABELS.map((label) => (
          <span key={label} className={CALENDAR_STYLES.weekday}>
            <span className={CALENDAR_STYLES.phoneOnly}>{label.charAt(0)}</span>
            <span className={CALENDAR_STYLES.desktopInline}>{label}</span>
          </span>
        ))
      )}
    </div>
  )
}
