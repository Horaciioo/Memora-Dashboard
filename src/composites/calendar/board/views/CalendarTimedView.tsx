import { CalendarTimeGrid } from '@/composites/calendar/CalendarTimeGrid'
import { EventBarLayer } from '@/composites/calendar/EventBarLayer'
import { PeriodFrameLayer } from '@/composites/calendar/PeriodFrameLayer'
import { ZoneTitleLayer } from '@/composites/calendar/ZoneTitleLayer'
import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { DayBands } from '@/composites/calendar/board/parts/DayBands'
import { EntryCard } from '@/composites/calendar/board/parts/EntryCard'
import { StretchBar } from '@/composites/calendar/board/parts/StretchBar'
import { ZoneBands, ZoneLabels } from '@/composites/calendar/board/parts/ZoneBands'
import { laneDepth } from '@/core/lib/calendar/periodLanes'
import { laneHeight } from '@/core/lib/calendar/laneHeight'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'
import { CalendarKinds } from '@/utils/constants/organisation/calendar'
import { atMinute, toFieldValue } from '@/utils/format/domains/calendar'
import { cn } from '@/utils/classnames'

/**
 * Timed grids
 * @param {Object} props - View
 * @param {CalendarBoardState} props.board - Board state
 * @return {JSX.Element}
 */

export const CalendarTimedView = ({ board }: { board: CalendarBoardState }) => {
  const { period, layout, index, dialogs, calendar, columns, canManage } = board
  const { days } = period
  const bars = layout.eventBars[0] ?? []

  return (
    <>
      <div className={cn(CALENDAR_STYLES.allDay, columns)}>
        <span className={CALENDAR_STYLES.allDayLabel}>{CALENDAR_COPY.allDayRow}</span>
        {days.map((day, column) => (
          <div
            key={day.key}
            className={CALENDAR_STYLES.allDayCell}
            onMouseEnter={() => board.setHoverDay(day.key)}
            onMouseLeave={() => board.setHoverDay(null)}
          >
            {laneDepth(bars, column) > 0 && (
              <span
                aria-hidden="true"
                className={CALENDAR_STYLES.barSpacer}
                style={laneHeight(laneDepth(bars, column), 'bar')}
              />
            )}
            <ZoneLabels board={board} dayKey={day.key} />
            <DayBands board={board} dayKey={day.key} />
            {index
              .cardsOf(day.key, board.isMobile)
              .filter((entry) => entry.allDay)
              .map((entry) => (
                <EntryCard
                  key={`${day.key}:${entry.id}`}
                  board={board}
                  entry={entry}
                  container={day.key}
                  line
                />
              ))}
          </div>
        ))}
        <EventBarLayer
          placed={bars}
          columns={days.length}
          renderBar={(run) => <StretchBar board={board} run={run} />}
          className={CALENDAR_STYLES.barLayerAllDay}
        />
      </div>

      <div className={CALENDAR_STYLES.scroller} data-grid-scroller>
        <CalendarTimeGrid
          days={days}
          entries={board.visible.filter(
            (entry) => entry.kind === CalendarKinds.Event && !entry.allDay
          )}
          columns={columns}
          canManage={canManage}
          selection={dialogs.selection}
          onDraw={(drawn) =>
            dialogs.openForm(null, {
              kind: CalendarKinds.Event,
              allDay: false,
              startsAt: toFieldValue(atMinute(drawn.fromDay, drawn.startMinute)),
              endsAt: toFieldValue(atMinute(drawn.toDay, drawn.endMinute)),
            })
          }
          onSelectMany={dialogs.setSelection}
          onMove={(entry, dayKey, startMinute) =>
            void calendar.move(entry.id, atMinute(dayKey, startMinute))
          }
          onOpen={dialogs.openEntry}
          onHoverDay={board.setHoverDay}
          zoneTitles={
            <>
              <ZoneTitleLayer
                spots={layout.titleSpots}
                bands={days.map((day) => (
                  <ZoneBands key={day.key} board={board} dayKey={day.key} />
                ))}
                shownIds={board.hoveredZones}
                columns={days.length}
                className={CALENDAR_STYLES.layerTimed}
              />
              <PeriodFrameLayer
                runs={layout.runs}
                columns={days.length}
                onOpen={(entry) => dialogs.openEntry(entry, false)}
                className={CALENDAR_STYLES.layerTimed}
              />
            </>
          }
        />
      </div>
    </>
  )
}
