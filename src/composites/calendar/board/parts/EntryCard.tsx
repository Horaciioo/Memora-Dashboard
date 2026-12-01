import { CalendarEntryChip } from '@/composites/calendar/CalendarEntryChip'
import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import type { CalendarEntry } from '@/types/organisation/calendar'

interface EntryCardProps {
  board: CalendarBoardState
  entry: CalendarEntry
  // Drop container it is dragged from
  container: string
  line?: boolean
}

/**
 * Draw one card of the grid
 * @param {Object} props - Card
 * @param {CalendarBoardState} props.board - Board state
 * @param {CalendarEntry} props.entry - Entry to draw
 * @param {string} props.container - Container dragged from
 * @param {boolean} [props.line] - Drawn as a line
 * @return {JSX.Element}
 */

export const EntryCard = ({ board, entry, container, line }: EntryCardProps) => (
  <CalendarEntryChip
    entry={entry}
    line={line}
    selected={board.dialogs.selection.includes(entry.id)}
    draggable={board.canManage && !entry.readOnly}
    onOpen={board.dialogs.openEntry}
    dragProps={board.gestures.itemProps({ id: entry.id, from: container })}
  />
)
