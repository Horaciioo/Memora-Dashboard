'use client'

import { ParticipantsBox } from '@/composites/recruitment/file/ParticipantsBox'
import type { EditableEntry } from '@/components/structures/inline/EditableDetailGrid'
import { FileOverview } from '@/components/structures/page/file/FileOverview'
import { Section } from '@/components/structures/page/Section'
import { AdminGestures } from '@/composites/recruitment/file/admin/AdminGestures'
import { useRecruitmentState } from '@/composites/recruitment/file/RecruitmentFileContext'
import { useSessionRecord } from '@/composites/recruitment/file/useSessionRecord'
import { SessionState } from '@/composites/shared/SessionState'
import {
  RECRUITMENT_ADMIN_COPY,
  RECRUITMENT_STATE_COPY,
} from '@/declarations/recruitment/adminCopy'
import { SESSION_FILE_COPY } from '@/declarations/ui/copy'
import { MEMBER_ADMIN } from '@/declarations/ui/variants'
import { RecruitmentStatuses } from '@/utils/constants/organisation/recruitment'

/**
 * Session state & its people
 * @return {JSX.Element}
 */

export const AdminTab = () => {
  const { detail, can } = useRecruitmentState()
  const { record, teamEntry } = useSessionRecord()

  const entries: EditableEntry[] = [
    teamEntry(SESSION_FILE_COPY.responsables, 'responsableIds'),
    teamEntry(SESSION_FILE_COPY.recruiters, 'recruiterIds'),
    teamEntry(SESSION_FILE_COPY.observers, 'observerIds'),
  ]

  const { status, id } = detail.summary
  const isLive =
    status === RecruitmentStatuses.Announced || status === RecruitmentStatuses.Interviews

  return (
    <div className={MEMBER_ADMIN.stack}>
      <Section title={RECRUITMENT_ADMIN_COPY.sectionState} raised>
        <SessionState
          sentence={RECRUITMENT_STATE_COPY[status]}
          tone={isLive ? 'success' : 'caution'}
          idLabel={SESSION_FILE_COPY.id}
          sessionId={id}
        />
      </Section>
      <AdminGestures />
      <FileOverview
        groups={[{ id: 'team', title: SESSION_FILE_COPY.team, entries }]}
        values={record.values}
        issues={record.issues}
        disabled={!can.manage}
        onCommit={record.saveField}
      />
      <ParticipantsBox sessionId={id} participants={detail.participants} canManage={can.manage} />
    </div>
  )
}
