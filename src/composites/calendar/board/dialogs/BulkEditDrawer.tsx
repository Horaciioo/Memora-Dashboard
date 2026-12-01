import { useMemo } from 'react'

import { FormDrawer } from '@/components/structures/overlays/FormDrawer'
import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { BULK_FIELD_NAMES } from '@/declarations/calendar/board'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { FORM_SUBJECTS } from '@/declarations/ui/subjects'

/**
 * Drawer rewriting the selected entries
 * @param {Object} props - Drawer
 * @param {CalendarBoardState} props.board - Board state
 * @return {JSX.Element}
 */

export const BulkEditDrawer = ({ board }: { board: CalendarBoardState }) => {
  const { calendar, dialogs } = board
  const bulkFields = useMemo(
    () => board.fields.filter((field) => BULK_FIELD_NAMES.includes(field.name)),
    [board.fields]
  )

  return (
    <FormDrawer
      subject={FORM_SUBJECTS.selection}
      open={dialogs.dialog === 'bulk'}
      title={CALENDAR_COPY.editSelection}
      fields={bulkFields}
      issues={calendar.issues}
      isSaving={calendar.isSaving}
      onSubmit={async (values) => {
        // Untouched field leaves selection alone
        const filled = Object.fromEntries(
          Object.entries(values).filter(([, value]) => value !== null && value !== '')
        )
        if (Object.keys(filled).length === 0) return true

        const done = await calendar.updateMany(
          board.selected.map((entry) => entry.id),
          filled
        )
        if (done) dialogs.setSelection([])

        return done
      }}
      onClose={dialogs.closeDialog}
    />
  )
}
