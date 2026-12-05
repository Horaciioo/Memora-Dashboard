import { useRouter } from 'next/navigation'

import { FileTabs } from '@/components/structures/page/file/FileTabs'
import { MemberModerationView } from '@/composites/lives/MemberModerationView'
import { MemberAccessPanel } from '@/composites/members/MemberAccessPanel'
import { MemberJourney } from '@/composites/members/MemberJourney'
import { MemberOverview } from '@/composites/members/MemberOverview'
import { AbsencesTab } from '@/composites/members/file/tabs/AbsencesTab'
import { AdminTab } from '@/composites/members/file/tabs/AdminTab'
import { IdentityTab } from '@/composites/members/file/tabs/IdentityTab'
import { HistoryLog } from '@/components/structures/page/file/HistoryLog'
import { NotesTab } from '@/composites/members/file/tabs/NotesTab'
import { SocialsTab } from '@/composites/members/file/tabs/SocialsTab'
import type { MemberFileState } from '@/composites/members/file/hooks/useMemberFileState'
import { ACCESS_EDITABLE } from '@/declarations/access/editing'
import { MEMBER_ADMIN_COPY } from '@/declarations/members/admin'
import { MEMBER_COPY } from '@/declarations/members/copy'
import { ROUTES } from '@/declarations/navigation'
import { useAuthContext } from '@/managers/infrastructure/Security/AuthManager'
import { useSeal } from '@/managers/infrastructure/Security/SealManager'

/**
 * Tabs of one moderator file
 * @param {Object} props - Tabs
 * @param {MemberFileState} props.state - Shared file state
 * @return {JSX.Element}
 */

export const MemberFileTabList = ({ state }: { state: MemberFileState }) => {
  const router = useRouter()
  const { isAdmin } = useAuthContext()
  const { factor, promptUnlock } = useSeal()
  const { summary, file, dialogs, identity, departure, adminState, playAdmin, moderation } = state

  return (
    <FileTabs
      label={MEMBER_COPY.title}
      value={state.tab}
      onChange={state.setTab}
      tabs={[
        {
          value: 'overview',
          label: MEMBER_COPY.tabOverview,
          icon: 'dashboard',
          render: () => (
            <MemberOverview
              member={{ id: summary.id, name: summary.displayName, avatarUrl: summary.avatarUrl }}
              canManageSeats={adminState !== null}
              moderating={state.moderating}
              participations={state.participations}
              functions={summary.functions.map((fn) => fn.label)}
              playPresence={state.playPresence}
              onNavigate={state.setTab}
            />
          ),
        },
        {
          value: 'identity',
          label: MEMBER_COPY.tabIdentity,
          icon: 'sheet',
          render: () => (
            <IdentityTab
              boxes={state.boxes}
              values={identity.values}
              issues={file.issues}
              disabled={!state.canEdit}
              onCommit={state.saveField}
            />
          ),
        },
        {
          value: 'notes',
          label: MEMBER_COPY.tabNotes,
          icon: 'note',
          visible: state.canReadNotes,
          render: () => (
            <NotesTab
              notes={file.notes}
              canWrite={state.canWriteNotes}
              onAdd={() => dialogs.openDialog('note')}
              onPin={(noteId, pinned) => void file.pinNote(noteId, pinned)}
              onDelete={dialogs.setPendingNote}
            />
          ),
        },
        {
          value: 'absences',
          label: MEMBER_COPY.tabAbsences,
          icon: 'absences',
          render: () => (
            <AbsencesTab
              absences={file.absences}
              canPost={state.canPostAbsence}
              onOpen={dialogs.openAbsence}
              onRemove={dialogs.setPendingAbsence}
            />
          ),
        },
        {
          value: 'socials',
          label: MEMBER_COPY.tabSocials,
          icon: 'link',
          render: () => (
            <SocialsTab
              socials={file.socials}
              canWrite={state.canWriteSocials}
              onOpen={dialogs.openSocial}
              onRemove={dialogs.setPendingSocial}
            />
          ),
        },
        {
          value: 'access',
          label: MEMBER_COPY.tabAccess,
          icon: 'key',
          visible: state.canManageAccess && ACCESS_EDITABLE,
          render: () => (
            <MemberAccessPanel
              overrides={file.overrides}
              inherited={state.inherited}
              youtubers={summary.youtubers}
              sealed={!isAdmin && !factor.seal.isUnsealed}
              isSaving={file.isSaving}
              onSave={file.saveOverrides}
              onSealed={promptUnlock}
            />
          ),
        },
        {
          value: 'path',
          label: MEMBER_COPY.tabPath,
          icon: 'path',
          render: () => (
            <MemberJourney
              summary={summary}
              onOpen={(href) => router.push(href)}
              hrefs={{
                recruitment: state.recruitmentSessionId
                  ? ROUTES.recruitment(state.recruitmentSessionId)
                  : null,
                academy:
                  summary.academyJuniorId && summary.academySessionId
                    ? ROUTES.junior(summary.academySessionId, summary.academyJuniorId)
                    : null,
              }}
            />
          ),
        },
        {
          value: 'moderation',
          label: MEMBER_COPY.tabModeration,
          icon: 'shield',
          visible: moderation !== undefined,
          render: () =>
            moderation !== undefined && (
              <MemberModerationView
                view={moderation}
                canOpenReports={state.canOpenReports}
                canDelete={state.canDeleteLives}
                accountId={summary.id}
              />
            ),
        },
        {
          value: 'admin',
          label: MEMBER_ADMIN_COPY.tab,
          icon: 'alert',
          danger: true,
          visible: adminState !== null || playAdmin !== null,
          render: () => (
            <AdminTab
              view={state.adminView}
              onViewChange={state.setAdminView}
              summary={summary}
              adminState={adminState}
              playAdmin={playAdmin}
              admin={departure.admin}
              canDelete={state.canDelete}
              onDepart={departure.depart}
              onShowMessage={departure.setMessage}
              onSanction={() => departure.setIsSanctioning(true)}
              role={
                isAdmin && state.roleField
                  ? {
                      field: state.roleField,
                      values: identity.values,
                      issues: file.issues,
                      canEdit: state.canEdit,
                      onCommit: state.saveField,
                    }
                  : null
              }
            />
          ),
        },
        {
          value: 'logs',
          label: MEMBER_COPY.tabLogs,
          icon: 'history',
          visible: state.canReadLogs,
          render: () => (
            <HistoryLog
              entries={state.activity}
              emptyTitle={MEMBER_COPY.logsEmptyTitle}
              emptyDescription={MEMBER_COPY.logsEmptyDescription}
            />
          ),
        },
      ]}
    />
  )
}
