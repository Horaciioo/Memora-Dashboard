'use client'

import { useSearchParams } from 'next/navigation'
import { ANNOUNCEMENT_PARAM } from '@/declarations/work/announcements'
import { Avatar } from '@/components/elements/display/avatars/Avatar'
import Link from '@/components/elements/navigation/AppLink'
import { HistoryLog } from '@/components/structures/page/file/HistoryLog'
import { FileHead } from '@/components/structures/page/file/FileHead'
import { FileTabs } from '@/components/structures/page/file/FileTabs'
import { CalendarTab } from '@/composites/recruitment/file/tabs/CalendarTab'
import { CandidatesTab } from '@/composites/recruitment/file/tabs/CandidatesTab'
import { MeTab } from '@/composites/recruitment/file/tabs/MeTab'
import { InstructionsTab } from '@/composites/recruitment/file/tabs/InstructionsTab'
import { AdminTab } from '@/composites/recruitment/file/tabs/AdminTab'
import { OverviewTab } from '@/composites/recruitment/file/tabs/OverviewTab'
import { RecruitmentDrawers } from '@/composites/recruitment/file/RecruitmentDrawers'
import { RecruitmentFileProvider } from '@/composites/recruitment/file/RecruitmentFileContext'
import { ResultsTab } from '@/composites/recruitment/file/tabs/ResultsTab'
import type { ActivityEntry } from '@/core/services/system/activity/ActivityService'
import { hasInterviewToday, myInterviews } from '@/core/lib/recruitment/interviews/mySchedule'
import { RECRUITMENT_COPY } from '@/declarations/recruitment/copy'
import { ROUTES } from '@/declarations/navigation'
import { SESSION_FILE_COPY } from '@/declarations/ui/copy'
import type {
  RecruitmentDetail,
  RecruitmentFields,
  RecruitmentRights,
} from '@/types/organisation/recruitment'

export interface RecruitmentFileProps {
  detail: RecruitmentDetail
  fields: RecruitmentFields
  can: RecruitmentRights
  activity: ActivityEntry[]
  serverTime: string
}

/**
 * Recruitment session head
 * @param {RecruitmentDetail} detail - File resolved server-side
 * @param {RecruitmentFields} fields - Declarations of the forms
 * @param {RecruitmentRights} can - What the viewer may do
 * @param {ActivityEntry[]} activity - Journal entries
 * @param {string} serverTime - Server time at load
 * @return {JSX.Element}
 */

export const RecruitmentFile = ({
  detail,
  fields,
  can,
  activity,
  serverTime,
}: RecruitmentFileProps) => {
  const { summary } = detail
  const params = useSearchParams()
  const isFocused = params.has(ANNOUNCEMENT_PARAM)
  const mine = [
    ...myInterviews(detail.candidates, can.viewerId, 'recruiters'),
    ...myInterviews(detail.candidates, can.viewerId, 'observers'),
  ]
  const hasToday = hasInterviewToday(mine, new Date(serverTime).getTime())
  return (
    <RecruitmentFileProvider detail={detail} fields={fields} can={can}>
      <div className="flex flex-col gap-8">
        <FileHead
          lead={<Avatar name={summary.youtuber.label} src={summary.youtuber.image} size="xl" />}
          title={summary.name}
          meta={
            summary.academySessionId &&
            summary.promotionTitle && (
              <span>
                {RECRUITMENT_COPY.attachedAcademy} :{' '}
                <Link href={ROUTES.session(summary.academySessionId)} className="underline">
                  {summary.promotionTitle}
                </Link>
              </span>
            )
          }
        />

        <FileTabs
          surface="recruitment"
          label={RECRUITMENT_COPY.title}
          initial={isFocused ? 'calendar' : hasToday ? 'me' : undefined}
          tabs={[
            {
              value: 'me',
              label: RECRUITMENT_COPY.tabMe,
              icon: 'me',
              visible: can.manage || mine.length > 0,
              render: () => <MeTab serverTime={serverTime} />,
            },
            {
              value: 'overview',
              label: SESSION_FILE_COPY.tabOverview,
              icon: 'sheet',
              render: () => <OverviewTab />,
            },
            {
              value: 'instructions',
              label: RECRUITMENT_COPY.tabInstructions,
              icon: 'note',
              render: () => <InstructionsTab />,
            },
            {
              value: 'candidates',
              label: RECRUITMENT_COPY.tabCandidates,
              icon: 'members',
              render: () => <CandidatesTab />,
            },
            {
              value: 'calendar',
              label: RECRUITMENT_COPY.tabCalendar,
              icon: 'meetings',
              render: () => <CalendarTab />,
            },
            {
              value: 'results',
              label: RECRUITMENT_COPY.tabResults,
              icon: 'projects',
              render: () => <ResultsTab />,
            },
            {
              value: 'admin',
              label: RECRUITMENT_COPY.tabAdmin,
              icon: 'settings',
              visible: can.manage,
              render: () => <AdminTab />,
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

        <RecruitmentDrawers />
      </div>
    </RecruitmentFileProvider>
  )
}
