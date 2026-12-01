import { CalendarEntryChip } from '@/composites/calendar/CalendarEntryChip'
import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import type { PeriodRun } from '@/core/lib/calendar/periodRuns'

/**
 * Bar of multi-day event
 * @param {Object} props - Bar
 * @param {CalendarBoardState} props.board - Board state
 * @param {PeriodRun} props.run - Stretch on its row
 * @return {JSX.Element}
 */

export const StretchBar = ({ board, run }: { board: CalendarBoardState; run: PeriodRun }) => (
  <CalendarEntryChip
    entry={run.entry}
    line
    stretch={{ opens: run.opens, closes: run.closes }}
    selected={board.dialogs.selection.includes(run.entry.id)}
    draggable={board.canManage && !run.entry.readOnly}
    onOpen={board.dialogs.openEntry}
    dragProps={board.gestures.itemProps({
      id: run.entry.id,
      from: board.layout.dayRows[run.row][run.from].key,
    })}
  />
)
