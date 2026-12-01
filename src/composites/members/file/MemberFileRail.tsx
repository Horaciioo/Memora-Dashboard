import { EditableDetailGrid } from '@/components/structures/inline/EditableDetailGrid'
import type { EditableEntry } from '@/components/structures/inline/EditableDetailGrid'
import { MemberRail } from '@/composites/members/MemberRail'
import { NoteStamp } from '@/composites/members/NoteStamp'
import type { MemberFile } from '@/core/hooks/data/people/useMemberFile'
import { MEMBER_COPY } from '@/declarations/members/copy'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import type { FieldValue, FormValues } from '@/types/content/forms'
import type { MemberNote, MemberSummary } from '@/types/people/members'

interface MemberFileRailProps {
  summary: MemberSummary
  entries: EditableEntry[]
  values: FormValues
  issues: MemberFile['issues']
  pinnedNotes: MemberNote[]
  canEdit: boolean
  isLocked: boolean
  isFrozen: boolean
  onEditPortrait: () => void
  onCommit: (name: string, value: FieldValue) => Promise<boolean>
}

/**
 * Portrait rail with contact & pinned notes
 * @param {Object} props - Rail
 * @param {MemberSummary} props.summary - Member summary
 * @param {EditableEntry[]} props.entries - Contact entries
 * @param {FormValues} props.values - Identity values
 * @param {MemberFile['issues']} props.issues - Form issues
 * @param {MemberNote[]} props.pinnedNotes - Pinned notes shown
 * @param {boolean} props.canEdit - Viewer may edit
 * @param {boolean} props.isLocked - Root account locked
 * @param {boolean} props.isFrozen - Account frozen
 * @param {() => void} props.onEditPortrait - Opens the identity drawer
 * @param {(name: string, value: FieldValue) => Promise<boolean>} props.onCommit - Saves a field
 * @return {JSX.Element}
 */

export const MemberFileRail = ({
  summary,
  entries,
  values,
  issues,
  pinnedNotes,
  canEdit,
  isLocked,
  isFrozen,
  onEditPortrait,
  onCommit,
}: MemberFileRailProps) => (
  <MemberRail
    summary={summary}
    canEdit={canEdit}
    isLocked={isLocked}
    onEditPortrait={onEditPortrait}
    onRename={(next) => onCommit('displayName', next)}
    isFrozen={isFrozen}
  >
    <EditableDetailGrid
      stacked
      entries={entries}
      values={values}
      issues={issues}
      disabled={!canEdit}
      onCommit={onCommit}
    />
    {pinnedNotes.length > 0 && (
      <div className={MEMBER_FILE.pinned}>
        <span className={MEMBER_FILE.pinnedLabel}>{MEMBER_COPY.railPinned}</span>
        {pinnedNotes.map((note) => (
          <article key={note.id} className={MEMBER_FILE.pinnedNote}>
            <span className={MEMBER_FILE.noteHead}>
              <NoteStamp note={note} />
            </span>
            <p className={MEMBER_FILE.noteBody}>{note.body}</p>
          </article>
        ))}
      </div>
    )}
  </MemberRail>
)
