import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { DayBands } from '@/composites/calendar/board/parts/DayBands'
import { EntryCard } from '@/composites/calendar/board/parts/EntryCard'
import { ZoneLabels } from '@/composites/calendar/board/parts/ZoneBands'
import { MobileDayDots } from '@/composites/calendar/mobile/MobileDayDots'
import { isSingleDay } from '@/core/lib/calendar/dayIndex'
import { laneHeight } from '@/core/lib/calendar/laneHeight'
import { laneDepth } from '@/core/lib/calendar/periodLanes'
import type { LanedRun } from '@/core/lib/calendar/periodLanes'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { CALENDAR_SETTINGS } from '@/declarations/configurations/settings'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { CALENDAR_MOBILE, CALENDAR_STYLES } from '@/declarations/ui/variants'
import { CalendarKinds } from '@/utils/constants/organisation/calendar'
import type { CalendarDay } from '@/utils/format/domains/calendar'
import { cn } from '@/utils/classnames'

const DayAddIcon = ICONS.add

interface CalendarDayCellProps {
  board: CalendarBoardState
  day: CalendarDay
  // Event bars of the week
  bars: LanedRun[]
  column: number
  // Phone period lines of the week
  lanes: number
  hasRoom: boolean
}

/**
 * One day of the month grid
 * @param {Object} props - Day
 * @param {CalendarBoardState} props.board - Board state
 * @param {CalendarDay} props.day - Day drawn
 * @param {LanedRun[]} props.bars - Event bars of the week
 * @param {number} props.column - Column in the week
 * @param {number} props.lanes - Phone period lines
 * @param {boolean} props.hasRoom - Week keeps room for bars
 * @return {JSX.Element}
 */

export const CalendarDayCell = ({
  board,
  day,
  bars,
  column,
  lanes,
  hasRoom,
}: CalendarDayCellProps) => {
  const { index, dialogs, gestures, isMobile, canManage } = board
  const depth = laneDepth(bars, column)
  // Lines of the day
  const cards = [
    ...index.entriesOf(day.key, CalendarKinds.Period).filter(isSingleDay),
    ...index.cardsOf(day.key, isMobile),
  ].sort((left, right) => left.startsAt.localeCompare(right.startsAt))
  const shown = cards.slice(
    0,
    isMobile
      ? CALENDAR_SETTINGS.maxEntriesPerDayMobile
      : Math.max(CALENDAR_SETTINGS.maxEntriesPerDay - depth, 0)
  )
  const hiddenCount = cards.length - shown.length

  return (
    <div
      className={cn(
        CALENDAR_STYLES.day,
        !day.isCurrentMonth && CALENDAR_STYLES.dayOutside,
        gestures.covers(day.key) && CALENDAR_STYLES.dayDrafted,
        (bars.length > 0 ? hasRoom : index.periodsOn(day.key).length > 0) &&
          CALENDAR_STYLES.periodRoom,
        !isMobile && index.periodAt(day.key) && CALENDAR_STYLES.dayInPeriod,
        gestures.over === day.key && 'is-drop-target'
      )}
      {...(canManage ? gestures.containerProps(day.key) : {})}
      {...gestures.slotProps(day.key)}
      onMouseEnter={() => board.setHoverDay(day.key)}
      onClick={(event) => {
        // Tap on chip or label acts
        if ((event.target as HTMLElement).closest('button, a')) return
        if (isMobile) return board.pickDay(day.key)

        // Drafting opens for managers
        const period = canManage ? undefined : index.periodAt(day.key)
        if (period) dialogs.openEntry(period, false)
      }}
    >
      <button
        type="button"
        onClick={() => board.pickDay(day.key)}
        className={cn(
          CALENDAR_STYLES.dayNumber,
          CALENDAR_STYLES.dayNumberButton,
          !day.isCurrentMonth && CALENDAR_STYLES.dayNumberOutside,
          day.isToday && CALENDAR_STYLES.dayNumberToday
        )}
      >
        {day.dayOfMonth}
      </button>
      <span
        aria-hidden="true"
        className={CALENDAR_MOBILE.laneSpacer}
        style={laneHeight(lanes, 'period')}
      />
      {depth > 0 && (
        <span
          aria-hidden="true"
          className={CALENDAR_STYLES.barSpacer}
          style={laneHeight(depth, 'bar')}
        />
      )}
      {canManage && !isMobile && (
        <button
          type="button"
          aria-label={CALENDAR_COPY.add}
          className={CALENDAR_STYLES.dayAdd}
          onClick={() => dialogs.openFormOn(day.key)}
        >
          <DayAddIcon className={CALENDAR_STYLES.dayAddGlyph} aria-hidden="true" />
        </button>
      )}
      <ZoneLabels board={board} dayKey={day.key} />
      <DayBands board={board} dayKey={day.key} />
      {isMobile ? (
        <MobileDayDots entries={shown} />
      ) : (
        shown.map((entry) => (
          <EntryCard
            key={`${day.key}:${entry.id}`}
            board={board}
            entry={entry}
            container={day.key}
            line
          />
        ))
      )}
      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => board.pickDay(day.key)}
          className={CALENDAR_STYLES.overflow}
        >
          <span className={CALENDAR_STYLES.phoneOnly}>{`+${hiddenCount}`}</span>
          <span className={CALENDAR_STYLES.desktopInline}>
            {`+${hiddenCount}`}
            <span className={CALENDAR_STYLES.smInline}> {CALENDAR_COPY.more}</span>
          </span>
        </button>
      )}
    </div>
  )
}
