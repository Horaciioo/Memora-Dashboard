'use client'

import { MemberFileDialogs } from '@/composites/members/file/MemberFileDialogs'
import { MemberFileRail } from '@/composites/members/file/MemberFileRail'
import { MemberFileTabList } from '@/composites/members/file/MemberFileTabList'
import type { MemberFileTabsProps } from '@/composites/members/file/types'
import { useMemberFileState } from '@/composites/members/file/hooks/useMemberFileState'
import { DepartureMessageDialog } from '@/composites/members/admin/DepartureMessageDialog'
import { SanctionDrawer } from '@/composites/members/admin/SanctionDrawer'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import { cn } from '@/utils/classnames'

export type { MemberFileTabsProps }

/**
 * Tabs of one moderator file
 * @param {MemberDetail} detail - File resolved server-side
 * @param {string | null} recruitmentSessionId - Session holding their application
 * @param {FieldDefinition[]} memberFields - Declarations of the file form
 * @param {FieldDefinition[]} noteFields - Declarations of the note form
 * @param {FieldDefinition[]} socialFields - Declarations of the social form
 * @param {FieldDefinition[]} absenceFields - Declarations of the absence form
 * @param {ActivityEntry[]} activity - Journal entries
 * @param {PermissionLayers} overrides - Permission overwrites
 * @param {Record<string, PermissionName[]>} inherited - Permissions inheritance grants
 * @param {boolean} canUpdate - Member may edit the file
 * @param {boolean} canReadNotes - Member may read private remarks
 * @param {boolean} canWriteNotes - Member may write private remarks
 * @param {boolean} canReadLogs - Member may read the journal
 * @param {boolean} canManageAccess - Member may change permissions
 * @param {boolean} canPostAbsence - Viewer may post absence
 * @return {JSX.Element}
 */

export const MemberFileTabs = (props: MemberFileTabsProps) => {
  const state = useMemberFileState(props)
  const { file, dialogs, identity, departure, summary } = state

  return (
    <div className={MEMBER_FILE.layout}>
      {/* Phone identity box overview */}
      <div className={cn(MEMBER_FILE.railStack, state.tab !== 'overview' && 'hidden md:flex')}>
        <MemberFileRail
          summary={summary}
          entries={state.rail}
          values={identity.values}
          issues={file.issues}
          pinnedNotes={state.canReadNotes ? file.notes.filter((note) => note.pinned) : []}
          canEdit={state.canEdit}
          isLocked={state.isLocked}
          isFrozen={state.adminState?.frozenAt != null}
          onEditPortrait={() => dialogs.openDialog('identity')}
          onCommit={state.saveField}
        />
      </div>

      <div className={MEMBER_FILE.main}>
        <MemberFileTabList state={state} />
      </div>

      {departure.isSanctioning && (
        <SanctionDrawer
          open
          isSaving={departure.admin.isSaving}
          onSubmit={departure.sanction}
          onClose={() => departure.setIsSanctioning(false)}
        />
      )}

      <DepartureMessageDialog
        open={departure.message !== null}
        body={departure.message ?? ''}
        onClose={() => departure.setMessage(null)}
      />

      <MemberFileDialogs
        state={dialogs}
        file={file}
        title={summary.displayName}
        values={identity.values}
        identityFields={state.identityFields}
        noteFields={props.noteFields}
        socialFields={props.socialFields}
        absenceFields={props.absenceFields}
        onSaveIdentity={identity.save}
      />
    </div>
  )
}
