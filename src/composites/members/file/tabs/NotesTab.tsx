import { Button } from '@/components/elements/actions/Button'
import { Status } from '@/components/elements/display/Status'
import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { AddRow } from '@/components/structures/inline/AddRow'
import { Section } from '@/components/structures/page/Section'
import { NoteStamp } from '@/composites/members/NoteStamp'
import { MEMBER_COPY } from '@/declarations/members/copy'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import { ACTION_COPY } from '@/declarations/ui/copy'
import { useMenu } from '@/managers/front-end'
import type { MenuItem } from '@/managers/front-end'
import type { MemberNote } from '@/types/people/members'
import { cn } from '@/utils/classnames'

interface NotesTabProps {
  notes: MemberNote[]
  canWrite: boolean
  onAdd: () => void
  onPin: (noteId: string, pinned: boolean) => void
  onDelete: (noteId: string) => void
}

/**
 * Private remarks of the file
 * @param {Object} props - Tab
 * @param {MemberNote[]} props.notes - Remarks
 * @param {boolean} props.canWrite - Viewer may write remarks
 * @param {() => void} props.onAdd - Opens the note drawer
 * @param {(noteId: string, pinned: boolean) => void} props.onPin - Pins or unpins a note
 * @param {(noteId: string) => void} props.onDelete - Asks to delete a note
 * @return {JSX.Element}
 */

export const NotesTab = ({ notes, canWrite, onAdd, onPin, onDelete }: NotesTabProps) => {
  const { contextMenu } = useMenu()

  const noteMenu = (noteId: string, pinned: boolean): MenuItem[] => [
    {
      id: 'pin',
      label: pinned ? MEMBER_COPY.noteUnpin : MEMBER_COPY.notePin,
      icon: 'star',
      disabled: !canWrite,
      onSelect: () => onPin(noteId, !pinned),
    },
    {
      id: 'delete',
      label: ACTION_COPY.delete,
      icon: 'remove',
      danger: true,
      separatorBefore: true,
      disabled: !canWrite,
      onSelect: () => onDelete(noteId),
    },
  ]

  // Pinned first
  const ordered = [...notes].sort((left, right) => Number(right.pinned) - Number(left.pinned))

  return (
    <Section title={MEMBER_COPY.notesTitle} bare>
      {notes.length === 0 ? (
        <EmptyState
          figure="notes"
          title={MEMBER_COPY.notesEmptyTitle}
          description={MEMBER_COPY.notesEmptyDescription}
          action={
            <Button variant="primary" icon="add" disabled={!canWrite} onClick={onAdd}>
              {MEMBER_COPY.noteAdd}
            </Button>
          }
        />
      ) : (
        <div className={MEMBER_FILE.notesGrid}>
          {ordered.map((note) => (
            <article
              key={note.id}
              onContextMenu={contextMenu(noteMenu(note.id, note.pinned))}
              className={cn(MEMBER_FILE.note, note.pinned && MEMBER_FILE.notePinned)}
            >
              <span className={MEMBER_FILE.noteHead}>
                {note.pinned && <Status label={MEMBER_COPY.notePin} tone="warning" icon="star" />}
                <NoteStamp note={note} />
              </span>
              <p className={MEMBER_FILE.noteBody}>{note.body}</p>
            </article>
          ))}
          <AddRow tile="note" label={MEMBER_COPY.noteAdd} disabled={!canWrite} onClick={onAdd} />
        </div>
      )}
    </Section>
  )
}
