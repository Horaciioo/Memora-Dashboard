import { FormDrawer } from '@/components/structures/overlays/FormDrawer'
import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { FORM_SUBJECTS } from '@/declarations/ui/subjects'

/**
 * Entry form drawer
 * @param {Object} props - Drawer
 * @param {CalendarBoardState} props.board - Board state
 * @return {JSX.Element}
 */

export const EventFormDrawer = ({ board }: { board: CalendarBoardState }) => {
  const { calendar, dialogs } = board
  const { editing } = dialogs

  return (
    <FormDrawer
      subject={FORM_SUBJECTS.event}
      open={dialogs.dialog === 'form'}
      title={editing ? CALENDAR_COPY.edit : CALENDAR_COPY.add}
      fields={board.fields}
      initialValues={editing?.values ?? dialogs.draft ?? undefined}
      issues={calendar.issues}
      isSaving={calendar.isSaving}
      onSubmit={async (values) => {
        if (editing) return calendar.update(editing.id, values)

        const created = await calendar.create(values)
        if (created) board.revealCreated(created)

        return created !== null
      }}
      onClose={dialogs.closeDialog}
    />
  )
}
