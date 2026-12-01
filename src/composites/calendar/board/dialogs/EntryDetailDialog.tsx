import Link from '@/components/elements/navigation/AppLink'
import { Button } from '@/components/elements/actions/Button'
import { Dialog } from '@/components/structures/overlays/Dialog'
import { CalendarDetail } from '@/composites/calendar/CalendarDetail'
import { CalendarEntryFace } from '@/composites/calendar/CalendarEntryFace'
import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { CALENDAR_SOURCE_REGISTRY } from '@/declarations/calendar/registries'
import { ACTION_COPY } from '@/declarations/ui/copy'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'
import type { CalendarEntry } from '@/types/organisation/calendar'
import { CalendarKinds } from '@/utils/constants/organisation/calendar'

/**
 * Dialog width fitting the entry
 * @param {CalendarEntry | null} entry - Entry opened
 * @return {'sm' | 'md' | 'xl'} - Dialog size
 */

const detailSize = (entry: CalendarEntry | null): 'sm' | 'md' | 'xl' => {
  if (entry?.slot === 'range') return 'xl'
  if (entry?.slot) return 'sm'

  return entry?.rollCall || entry?.kind === CalendarKinds.Period ? 'xl' : 'md'
}

/**
 * Open slots of the project
 * @param {CalendarBoardState} board - Board state
 * @param {CalendarEntry} entry - Slot opened
 * @return {CalendarEntry[]} - Open slots of the same project
 */

const openSlotsOf = (board: CalendarBoardState, entry: CalendarEntry): CalendarEntry[] =>
  board.calendar.entries.filter(
    (slot) =>
      slot.slot === 'open' &&
      slot.id !== entry.id &&
      slot.values.projectId === entry.values.projectId
  )

/**
 * Actions under the detail
 * @param {Object} props - Footer
 * @param {CalendarBoardState} props.board - Board state
 * @param {CalendarEntry} props.entry - Entry opened
 * @return {JSX.Element | undefined}
 */

const DetailFooter = ({ board, entry }: { board: CalendarBoardState; entry: CalendarEntry }) => {
  const canWrite = !entry.readOnly && board.canManage
  if (!entry.href && !canWrite) return undefined

  return (
    <>
      {entry.href && (
        <Link href={entry.href}>
          <Button>{ACTION_COPY.open}</Button>
        </Link>
      )}
      {canWrite && (
        <>
          <Button
            variant="danger"
            onClick={() => {
              board.dialogs.setPendingDeletion([entry])
              board.dialogs.closeDialog()
            }}
          >
            {ACTION_COPY.delete}
          </Button>
          <Button
            variant="primary"
            className={CALENDAR_STYLES.editButton}
            onClick={() => board.dialogs.openForm(entry)}
          >
            {ACTION_COPY.edit}
          </Button>
        </>
      )}
    </>
  )
}

/**
 * Detail of the opened entry
 * @param {Object} props - Dialog
 * @param {CalendarBoardState} props.board - Board state
 * @return {JSX.Element}
 */

export const EntryDetailDialog = ({ board }: { board: CalendarBoardState }) => {
  const { calendar, dialogs, canManage, sessionId } = board
  const { opened } = dialogs
  // Detail stays in step with roster
  const openedEntry = opened
    ? (calendar.entries.find((row) => row.id === opened.id) ?? opened)
    : null

  return (
    <Dialog
      open={dialogs.dialog === 'detail' && opened !== null}
      title={openedEntry?.title ?? ''}
      lead={openedEntry?.face && <CalendarEntryFace face={openedEntry.face} size="md" />}
      description={opened ? CALENDAR_SOURCE_REGISTRY.get(opened.source).summary : undefined}
      size={detailSize(opened)}
      onClose={dialogs.closeDialog}
      footer={opened && <DetailFooter board={board} entry={opened} />}
    >
      {opened && (
        <CalendarDetail
          entry={opened}
          live={openedEntry ?? opened}
          pending={calendar.isSaving}
          onRespond={(status, hours) => void calendar.respond(opened.id, status, hours)}
          onMove={(accountId, status) => void calendar.moveAttendee(opened.id, accountId, status)}
          onRemind={() => void calendar.remind(opened.id)}
          onTakeSlot={!canManage ? () => void calendar.takeSlot(opened.id) : undefined}
          slotRange={calendar.entries.filter((slot) =>
            ((opened.values.rangeIds as string[] | undefined) ?? []).includes(slot.id)
          )}
          onPickSlot={(slot) => dialogs.openEntry(slot, false)}
          sessionId={sessionId}
          onOpenEvent={(event) => dialogs.openEntry(event, false)}
          slotAdmin={
            canManage
              ? {
                  openSlots: openSlotsOf(board, opened),
                  onPlace: (accountId) => void calendar.placeSlot(opened.id, accountId),
                  onCancel: (moveTo) => void calendar.cancelSlot(opened.id, moveTo),
                  onClearOpen: () => void calendar.clearOpenSlots(opened.id),
                }
              : undefined
          }
        />
      )}
    </Dialog>
  )
}
