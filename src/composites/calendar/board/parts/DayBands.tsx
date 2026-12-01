import { CalendarEntryChip } from '@/composites/calendar/CalendarEntryChip'
import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { EntryCard } from '@/composites/calendar/board/parts/EntryCard'
import { isSingleDay } from '@/core/lib/calendar/dayIndex'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'
import { CalendarKinds } from '@/utils/constants/organisation/calendar'
import { lastDayKey, toDayKey, weekdayOf } from '@/utils/format/domains/calendar'

/**
 * Bands across one day
 * @param {Object} props - Day
 * @param {CalendarBoardState} props.board - Board state
 * @param {string} props.dayKey - ISO day
 * @return {JSX.Element}
 */

export const DayBands = ({ board, dayKey }: { board: CalendarBoardState; dayKey: string }) => {
  const { unit } = board.period

  return (
    <>
      {board.index.entriesOf(dayKey, CalendarKinds.Period).map((entry) => {
        // Single day reads as bullet
        if (isSingleDay(entry)) {
          return unit === 'month' ? null : (
            <EntryCard
              key={`${dayKey}:${entry.id}`}
              board={board}
              entry={entry}
              container={dayKey}
              line
            />
          )
        }

        // Frame draws from desktop up
        if (unit === 'month') return null

        return (
          <div key={entry.id} className={CALENDAR_STYLES.phoneOnly}>
            <CalendarEntryChip
              entry={entry}
              band
              opensBand={toDayKey(entry.startsAt) === dayKey}
              closesBand={lastDayKey(entry.startsAt, entry.endsAt) === dayKey}
              titled={weekdayOf(dayKey) === 0}
              selected={board.dialogs.selection.includes(entry.id)}
              draggable={board.canManage && !entry.readOnly}
              onOpen={board.dialogs.openEntry}
              dragProps={board.gestures.itemProps({ id: entry.id, from: dayKey })}
            />
          </div>
        )
      })}
    </>
  )
}
