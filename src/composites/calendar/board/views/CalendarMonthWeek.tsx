import { EventBarLayer } from '@/composites/calendar/EventBarLayer'
import { PeriodFrameLayer } from '@/composites/calendar/PeriodFrameLayer'
import { ZoneTitleLayer } from '@/composites/calendar/ZoneTitleLayer'
import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { StretchBar } from '@/composites/calendar/board/parts/StretchBar'
import { ZoneBands } from '@/composites/calendar/board/parts/ZoneBands'
import { CalendarDayCell } from '@/composites/calendar/board/views/CalendarDayCell'
import { MobilePeriodBars } from '@/composites/calendar/mobile/MobilePeriodBars'
import { seatRuns } from '@/core/lib/calendar/periodLanes'
import { MONTH_ZONE_TITLE_CAP } from '@/declarations/calendar/board'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'
import type { CalendarDay } from '@/utils/format/domains/calendar'

interface CalendarMonthWeekProps {
  board: CalendarBoardState
  week: CalendarDay[]
  weekIndex: number
}

/**
 * One month row
 * @param {Object} props - Week
 * @param {CalendarBoardState} props.board - Board state
 * @param {CalendarDay[]} props.week - Days of the row
 * @param {number} props.weekIndex - Row index
 * @return {JSX.Element}
 */

export const CalendarMonthWeek = ({ board, week, weekIndex }: CalendarMonthWeekProps) => {
  const { layout, index, dialogs } = board
  const weekRuns = layout.runs.filter((run) => run.row === weekIndex)
  // Phone shows periods as bars
  const seated = seatRuns(weekRuns)
  const bars = layout.eventBars[weekIndex] ?? []
  // Bars need week numbers same height
  const hasRoom = week.some((day) => index.periodsOn(day.key).length > 0)

  return (
    <div className={CALENDAR_STYLES.monthWeek}>
      <div className={CALENDAR_STYLES.desktopContents}>
        <ZoneTitleLayer
          spots={layout.titleSpots.filter((spot) => spot.row === weekIndex)}
          bands={week.map((day) => (
            <ZoneBands key={day.key} board={board} dayKey={day.key} />
          ))}
          shownIds={board.hoveredZones}
          columns={week.length}
          cap={MONTH_ZONE_TITLE_CAP}
          className={CALENDAR_STYLES.layerWeek}
        />
        <PeriodFrameLayer
          runs={weekRuns}
          columns={week.length}
          onOpen={(entry) => dialogs.openEntry(entry, false)}
          className={CALENDAR_STYLES.layerWeek}
        />
      </div>
      <MobilePeriodBars
        placed={seated.placed}
        columns={week.length}
        onOpen={(entry) => dialogs.openEntry(entry, false)}
      />
      <EventBarLayer
        placed={bars}
        columns={week.length}
        renderBar={(run) => <StretchBar board={board} run={run} />}
        className={hasRoom ? CALENDAR_STYLES.barLayerRoom : CALENDAR_STYLES.barLayerMonth}
      />
      {week.map((day, column) => (
        <CalendarDayCell
          key={day.key}
          board={board}
          day={day}
          bars={bars}
          column={column}
          lanes={seated.lanes}
          hasRoom={hasRoom}
        />
      ))}
    </div>
  )
}
