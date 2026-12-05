'use client'

import { useRoutedTab } from '@/core/hooks/interaction/layout/useRoutedTab'
import { tabHref } from '@/core/lib/navigation/tabPath'

import { HistoryLog } from '@/components/structures/page/file/HistoryLog'
import { FileTabs } from '@/components/structures/page/file/FileTabs'
import { CandidateBilanTab } from '@/composites/recruitment/candidate/CandidateBilanTab'
import { CandidateComments } from '@/composites/recruitment/candidate/CandidateComments'
import { FileBack } from '@/composites/shared/FileBack'
import { CandidateRail } from '@/composites/recruitment/candidate/CandidateRail'
import { CandidateManagementTab } from '@/composites/recruitment/candidate/CandidateManagementTab'
import { CandidateOverview } from '@/composites/recruitment/candidate/CandidateOverview'
import {
  CandidateTimeline,
  CandidateTimelineBody,
} from '@/composites/recruitment/candidate/CandidateTimeline'
import {
  RecruitmentFileProvider,
  useRecruitmentState,
} from '@/composites/recruitment/file/RecruitmentFileContext'
import { usePageFocus } from '@/core/hooks/data/system/usePageFocus'
import { useClock } from '@/core/hooks/interaction/state/time/useClock'
import { useCandidateRecord } from '@/core/hooks/data/recruitment/useCandidateRecord'
import type { CandidateStage } from '@/core/lib/recruitment/candidates/candidateTimeline'
import { candidateStates, progressOf } from '@/core/lib/recruitment/candidates/candidateTimeline'
import { ROUTES } from '@/declarations/navigation'
import { CANDIDATE_COPY } from '@/declarations/recruitment/candidateCopy'
import { SESSION_FILE_COPY } from '@/declarations/ui/copy'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import { useMenu } from '@/managers/front-end'
import { cn } from '@/utils/classnames'
import type { ActivityEntry } from '@/core/services/system/activity/ActivityService'
import type {
  RecruitmentDetail,
  RecruitmentFields,
  RecruitmentRights,
} from '@/types/organisation/recruitment'

/**
 * Open candidate body rail
 * @param {Object} props - Component props
 * @param {string} props.candidateId - Candidate identifier
 * @param {ActivityEntry[]} props.activity - Journal of the candidate
 * @param {boolean} props.canManageFile - Reaches the management tab
 * @return {JSX.Element}
 */

const CandidateBody = ({
  candidateId,
  activity,
  canManageFile,
}: {
  candidateId: string
  activity: ActivityEntry[]
  // Viewer is a recruiter or above
  canManageFile: boolean
}) => {
  const { tab = 'overview', setTab } = useRoutedTab('candidate')
  const { detail, file, can, candidateMenu } = useRecruitmentState()
  const { contextMenu } = useMenu()
  const candidate = file.candidates.find((entry) => entry.id === candidateId)!
  const record = useCandidateRecord(candidate)

  // Memora offers candidate update on open
  usePageFocus(
    can.writeCandidates ? { kind: 'candidate', id: candidate.id, label: candidate.name } : null
  )

  const progress = progressOf(candidate, record.values)
  const states = candidateStates(progress, detail.outcomes, candidate.stageMarks, useClock())

  const back = tabHref(ROUTES.recruitment(detail.summary.id), 'candidates')

  const timelineProps = {
    states,
    onToggle: can.writeCandidates
      ? (stage: CandidateStage) => void file.markStage(candidate.id, stage)
      : undefined,
  }

  return (
    <div className={MEMBER_FILE.layout}>
      <FileBack label={CANDIDATE_COPY.back} href={back} />
      {/* Phone rail overview only */}
      <div
        className={cn(MEMBER_FILE.railStack, tab !== 'overview' && 'hidden md:flex')}
        onContextMenu={
          can.manage ? contextMenu(candidateMenu(candidate), candidate.name) : undefined
        }
      >
        <CandidateRail
          candidate={candidate}
          record={record}
          footer={
            <div className={MEMBER_FILE.railTimeline}>
              <CandidateTimeline {...timelineProps} />
            </div>
          }
        />
      </div>

      <div className={MEMBER_FILE.main}>
        <FileTabs
          label={CANDIDATE_COPY.interview}
          value={tab}
          onChange={setTab}
          tabs={[
            {
              value: 'overview',
              label: CANDIDATE_COPY.tabOverview,
              icon: 'sheet',
              render: () => (
                <CandidateOverview
                  record={record}
                  comments={<CandidateComments candidate={candidate} />}
                  timeline={<CandidateTimelineBody {...timelineProps} />}
                />
              ),
            },
            {
              value: 'report',
              label: CANDIDATE_COPY.tabBilan,
              icon: 'note',
              render: () => <CandidateBilanTab candidate={candidate} />,
            },
            {
              value: 'management',
              label: CANDIDATE_COPY.tabManagement,
              icon: 'settings',
              visible: canManageFile,
              render: () => <CandidateManagementTab candidate={candidate} record={record} />,
            },
            {
              value: 'logs',
              label: SESSION_FILE_COPY.tabLogs,
              icon: 'history',
              visible: can.readLogs,
              render: () => (
                <HistoryLog
                  entries={activity}
                  emptyTitle={SESSION_FILE_COPY.logsEmptyTitle}
                  emptyDescription={SESSION_FILE_COPY.logsEmptyDescription}
                />
              ),
            },
          ]}
        />
      </div>
    </div>
  )
}

export interface CandidateFileProps {
  detail: RecruitmentDetail
  fields: RecruitmentFields
  can: RecruitmentRights
  candidateId: string
  activity: ActivityEntry[]
}

/**
 * One candidate as a full page
 * @param {RecruitmentDetail} detail - Session resolved server-side
 * @param {RecruitmentFields} fields - Declarations of the forms
 * @param {RecruitmentRights} can - What the viewer may do
 * @param {string} candidateId - Candidate identifier
 * @param {ActivityEntry[]} activity - Journal of the candidate
 * @return {JSX.Element}
 */

export const CandidateFile = ({
  detail,
  fields,
  can,
  candidateId,
  activity,
}: CandidateFileProps) => {
  const candidate = detail.candidates.find((entry) => entry.id === candidateId)
  const isLocked = !can.manage && detail.bannedIds.includes(candidate?.discordId ?? '')

  // Barred file changed by managers
  const rights = isLocked ? { ...can, writeCandidates: false, canObserve: false } : can

  return (
    <RecruitmentFileProvider detail={detail} fields={fields} can={rights}>
      <CandidateBody
        candidateId={candidateId}
        activity={activity}
        canManageFile={can.writeCandidates}
      />
    </RecruitmentFileProvider>
  )
}
