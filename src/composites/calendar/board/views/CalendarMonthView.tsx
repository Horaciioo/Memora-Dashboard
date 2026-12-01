import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { CalendarMonthWeek } from '@/composites/calendar/board/views/CalendarMonthWeek'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'

/**
 * Month grid
 * @param {Object} props - View
 * @param {CalendarBoardState} props.board - Board state
 * @return {JSX.Element}
 */

export const CalendarMonthView = ({ board }: { board: CalendarBoardState }) => (
  <div className={CALENDAR_STYLES.month} onMouseLeave={() => board.setHoverDay(null)}>
    {board.layout.dayRows.map((week, weekIndex) => (
      <CalendarMonthWeek key={week[0]?.key} board={board} week={week} weekIndex={weekIndex} />
    ))}
  </div>
)
