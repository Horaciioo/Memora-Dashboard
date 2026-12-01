import { ConfirmDialog } from '@/components/structures/overlays/ConfirmDialog'
import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'

/**
 * Confirmation before deleting entries
 * @param {Object} props - Dialog
 * @param {CalendarBoardState} props.board - Board state
 * @return {JSX.Element}
 */

export const DeleteEntriesDialog = ({ board }: { board: CalendarBoardState }) => {
  const { calendar, dialogs } = board
  const { pendingDeletion } = dialogs
  const isMany = (pendingDeletion?.length ?? 0) > 1

  return (
    <ConfirmDialog
      open={pendingDeletion !== null}
      title={isMany ? CALENDAR_COPY.deleteManyTitle : CALENDAR_COPY.deleteTitle}
      description={isMany ? CALENDAR_COPY.deleteManyDescription : CALENDAR_COPY.deleteDescription}
      pending={calendar.isSaving}
      onCancel={() => dialogs.setPendingDeletion(null)}
      onConfirm={async () => {
        const ids = (pendingDeletion ?? []).map((entry) => entry.id)
        if (ids.length === 1) await calendar.remove(ids[0])
        else await calendar.removeMany(ids)

        dialogs.setSelection([])
        dialogs.setPendingDeletion(null)
      }}
    />
  )
}
