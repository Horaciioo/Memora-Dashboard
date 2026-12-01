import { Button } from '@/components/elements/actions/Button'
import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'

/**
 * Actions on the selected entries
 * @param {Object} props - Bar
 * @param {CalendarBoardState} props.board - Board state
 * @return {JSX.Element | null}
 */

export const CalendarSelectionBar = ({ board }: { board: CalendarBoardState }) => {
  const { selected, dialogs } = board
  if (selected.length === 0) return null

  return (
    <div className={CALENDAR_STYLES.selectionBar}>
      <span>{selected.length > 1 ? CALENDAR_COPY.selectedPlural : CALENDAR_COPY.selected}</span>
      <Button className={CALENDAR_STYLES.selectionClear} onClick={() => dialogs.setSelection([])}>
        {CALENDAR_COPY.clearSelection}
      </Button>
      <Button onClick={dialogs.openBulk}>{CALENDAR_COPY.editSelection}</Button>
      <Button variant="danger" onClick={() => dialogs.setPendingDeletion(selected)}>
        {CALENDAR_COPY.deleteSelection}
      </Button>
    </div>
  )
}
