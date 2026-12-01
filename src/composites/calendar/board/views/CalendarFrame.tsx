import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { CalendarMonthView } from '@/composites/calendar/board/views/CalendarMonthView'
import { CalendarTimedView } from '@/composites/calendar/board/views/CalendarTimedView'
import { CalendarWeekdays } from '@/composites/calendar/board/views/CalendarWeekdays'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'

/**
 * Swipeable grid with its weekday header
 * @param {Object} props - Frame
 * @param {CalendarBoardState} props.board - Board state
 * @return {JSX.Element}
 */

export const CalendarFrame = ({ board }: { board: CalendarBoardState }) => (
  <div className={CALENDAR_STYLES.frame} style={board.gestures.axisStyle} {...board.gestures.swipe}>
    <CalendarWeekdays board={board} />
    {board.isTimed ? <CalendarTimedView board={board} /> : <CalendarMonthView board={board} />}
  </div>
)
