'use client'

import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { FunctionEmblems, RoleGlyph } from '@/composites/members/MemberBadges'
import { MEMBER_COPY } from '@/declarations/members/copy'
import { ACTION_COPY } from '@/declarations/ui/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { LIST_STYLES } from '@/declarations/ui/variants'
import { LEADERSHIP_ROLES } from '@/utils/constants/access/hierarchy'
import { useMenu } from '@/managers/front-end'
import type { MemberSummary } from '@/types/people/members'
import { cn } from '@/utils/classnames'

export interface MemberCardProps {
  member: MemberSummary
  showNotesBubble: boolean
  canDelete: boolean
  onOpen: () => void
  onDelete: () => void
}

/**
 * Moderator box
 * @param {MemberSummary} member - Row to show
 * @param {boolean} showNotesBubble - Reveal the notes indicator
 * @param {boolean} canDelete - Member may drop this moderator
 * @param {() => void} onOpen - Called on click and on Enter
 * @param {() => void} onDelete - Called from the right click menu
 * @return {JSX.Element}
 */

export const MemberCard = ({
  member,
  showNotesBubble,
  canDelete,
  onOpen,
  onDelete,
}: MemberCardProps) => {
  const { contextMenu } = useMenu()
  const AbsentIcon = ICONS.absences
  const NotesIcon = ICONS.note

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === 'Enter') onOpen()
      }}
      onContextMenu={contextMenu([
        { id: 'open', label: ACTION_COPY.open, icon: 'forward', onSelect: onOpen },
        {
          id: 'copy',
          label: ACTION_COPY.copyId,
          icon: 'copy',
          onSelect: () => void navigator.clipboard.writeText(member.discordId),
        },
        {
          id: 'delete',
          label: ACTION_COPY.delete,
          icon: 'remove',
          danger: true,
          separatorBefore: true,
          disabled: !canDelete,
          onSelect: onDelete,
        },
      ])}
      className={cn(
        LIST_STYLES.card,
        LIST_STYLES.cardClickable,
        'flex-row items-center gap-2 px-2.5 py-2 sm:gap-3 sm:px-4 sm:py-3',
        member.isAbsent && LIST_STYLES.cardAbsent
      )}
    >
      <Avatar name={member.displayName} src={member.avatarUrl} size="sm" className="shrink-0" />
      <span className="flex min-w-0 flex-1">
        <span
          className={cn(
            'flex min-w-0 items-center gap-1.5 truncate font-medium',
            member.isAbsent && LIST_STYLES.cardAbsentName
          )}
        >
          <span className="truncate">{member.displayName}</span>
          {showNotesBubble && member.notesCount > 0 && (
            <span title={MEMBER_COPY.notesTitle} className={LIST_STYLES.cardNotesWrap}>
              <NotesIcon className={LIST_STYLES.cardNotes} />
              <span className="sr-only">{MEMBER_COPY.notesTitle}</span>
            </span>
          )}
          {member.isAbsent && (
            <span className={LIST_STYLES.cardAbsentNote}>
              <AbsentIcon className={LIST_STYLES.cardAbsentGlyph} aria-hidden="true" />
              <span className="hidden sm:inline">{MEMBER_COPY.absent}</span>
            </span>
          )}
        </span>
      </span>
      <span className={LIST_STYLES.cardExtra}>
        {LEADERSHIP_ROLES.includes(member.role) ? (
          <RoleGlyph
            role={member.role}
            className={member.isAbsent ? LIST_STYLES.cardAbsentEmblems : undefined}
            glyphClassName="h-5 w-5"
          />
        ) : (
          <FunctionEmblems
            member={member}
            className={cn('gap-1', member.isAbsent && LIST_STYLES.cardAbsentEmblems)}
            glyphClassName="h-5 w-5"
          />
        )}
      </span>
    </div>
  )
}
