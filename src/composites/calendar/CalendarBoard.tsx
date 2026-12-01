'use client'

import { Section } from '@/components/structures/page/Section'
import { FloatingAdd } from '@/composites/search/assistant/FloatingAdd'
import { CalendarAgenda } from '@/composites/calendar/CalendarAgenda'
import { BulkEditDrawer } from '@/composites/calendar/board/dialogs/BulkEditDrawer'
import { DeleteEntriesDialog } from '@/composites/calendar/board/dialogs/DeleteEntriesDialog'
import { EntryDetailDialog } from '@/composites/calendar/board/dialogs/EntryDetailDialog'
import { EventFormDrawer } from '@/composites/calendar/board/dialogs/EventFormDrawer'
import { useCalendarBoard } from '@/composites/calendar/board/hooks/useCalendarBoard'
import type { CalendarBoardProps } from '@/composites/calendar/board/types'
import { CalendarFrame } from '@/composites/calendar/board/views/CalendarFrame'
import { CalendarSelectionBar } from '@/composites/calendar/board/views/CalendarSelectionBar'
import { CalendarToolbar } from '@/composites/calendar/board/views/CalendarToolbar'
import { CalendarDaySheet } from '@/composites/calendar/mobile/CalendarDaySheet'
import { GUIDE_BEACONS } from '@/declarations/academy/guides'
import { ASSISTANT_OFFERS } from '@/declarations/assistant/offers'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { BEACON_ATTRIBUTE } from '@/declarations/ui/decor/beacons'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export type { CalendarBoardProps }

/**
 * Shared calendar
 * @param {CalendarEntry[]} initialEntries - Entries resolved server-side
 * @param {FieldOption[]} youtubers - Creators in perimeter
 * @param {FieldDefinition[]} fields - Declarations of the entry form
 * @param {string} anchor - ISO day the grid opens on
 * @param {boolean} canManage - Member may post & move entries
 * @param {string} [sessionId] - Bounds board to one session
 * @param {string} [focusEntryId] - Entry the board opens straight onto
 * @param {CalendarLayerName} [onlyLayer] - Calendar layer on board open
 * @param {FormValues} [startWith] - Values the form opens with
 * @return {JSX.Element}
 */

export const CalendarBoard = (props: CalendarBoardProps) => {
  const board = useCalendarBoard(props)
  const { period, dialogs, sessionId, canManage, isTimed } = board

  return (
    <>
      <Section description={CALENDAR_COPY.moveHint} bare>
        <div className={CALENDAR_STYLES.board}>
          <div
            className={cn(
              CALENDAR_STYLES.boardColumn,
              !sessionId && period.unit === 'month' && CALENDAR_STYLES.fillMonth,
              !sessionId && isTimed && CALENDAR_STYLES.fillTimed
            )}
          >
            <CalendarToolbar board={board} />
            <CalendarSelectionBar board={board} />
            {period.unit === 'agenda' ? (
              <CalendarAgenda
                days={period.days}
                entries={board.visible}
                selection={dialogs.selection}
                onOpen={dialogs.openEntry}
              />
            ) : (
              <CalendarFrame board={board} />
            )}
          </div>
        </div>
      </Section>

      <CalendarDaySheet
        dayKey={dialogs.pickedDay}
        entries={board.visible}
        selection={dialogs.selection}
        canManage={canManage}
        onOpen={(entry, additive) => {
          dialogs.setPickedDay(null)
          dialogs.openEntry(entry, additive)
        }}
        onCreate={(dayKey) => {
          dialogs.setPickedDay(null)
          dialogs.openFormOn(dayKey)
        }}
        onClose={() => dialogs.setPickedDay(null)}
      />

      {canManage && (
        <FloatingAdd
          {...{ [BEACON_ATTRIBUTE]: GUIDE_BEACONS.calendarAdd }}
          offer={ASSISTANT_OFFERS.event}
          onClick={() => dialogs.openForm(null)}
        />
      )}

      <EventFormDrawer board={board} />
      <BulkEditDrawer board={board} />
      <EntryDetailDialog board={board} />
      <DeleteEntriesDialog board={board} />
    </>
  )
}
