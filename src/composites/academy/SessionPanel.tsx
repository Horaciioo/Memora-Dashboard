'use client'

import Link from '@/components/elements/navigation/AppLink'
import { HistoryLog } from '@/components/structures/page/file/HistoryLog'
import { FileHead } from '@/components/structures/page/file/FileHead'
import { FileTabs } from '@/components/structures/page/file/FileTabs'
import { LaunchPimButton } from '@/composites/academy/LaunchPimButton'
import { DecisionFlow } from '@/composites/academy/review/DecisionFlow'
import { ReviewFlow } from '@/composites/academy/review/ReviewFlow'
import { AdminTab } from '@/composites/academy/session/AdminTab'
import { CalendarTab } from '@/composites/academy/session/CalendarTab'
import { GlossaryTab } from '@/composites/academy/session/GlossaryTab'
import { JuniorsTab } from '@/composites/academy/session/JuniorsTab'
import { PresencesTab } from '@/composites/academy/session/PresencesTab'
import { OverviewTab } from '@/composites/academy/session/OverviewTab'
import { SessionDrawers } from '@/composites/academy/session/SessionDrawers'
import {
  SessionFileProvider,
  useSessionState,
  type SessionCalendar,
  type SessionFields,
  type SessionRights,
} from '@/composites/academy/session/SessionFileContext'
import { CopyInviteLink } from '@/composites/onboarding/CopyInviteLink'
import { decisionQueue, reviewQueue } from '@/core/lib/academy/queues'
import type { ActivityEntry } from '@/core/services/system/activity/ActivityService'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { STEERING_COPY } from '@/declarations/academy/steering'
import { ROUTES } from '@/declarations/navigation'
import { SESSION_FILE_COPY } from '@/declarations/ui/copy'
import { ICONS, isIconName } from '@/declarations/ui/glyphs/icons'
import { accentVars } from '@/declarations/ui/theme/accents'
import { FILE_HEAD } from '@/declarations/ui/variants'
import type { PeriodView, PresenceTally, SessionAbsenceView } from '@/types/training/parkour'
import type { SessionDetail } from '@/types/training/academy'
import type { CommentView } from '@/types/content/comments'
import { AcademySessionStatuses } from '@/utils/constants/training/academy'
import { sessionTitle } from '@/utils/format/domains/academy'

/**
 * Head
 * @param {Object} props - Component props
 * @param {ActivityEntry[]} props.activity - Journal entries
 * @return {JSX.Element}
 */

const SessionBody = ({ activity }: { activity: ActivityEntry[] }) => {
  const { detail, session, fields, can, flow, setFlow } = useSessionState()
  const { summary } = detail
  const FunctionGlyph =
    summary.function.icon && isIconName(summary.function.icon) ? ICONS[summary.function.icon] : null
  const closeFlow = () => setFlow(null)

  return (
    <div className="flex flex-col gap-8">
      <FileHead
        lead={
          FunctionGlyph && (
            <span className="accent-text" style={accentVars(summary.function.accent)}>
              <FunctionGlyph className={FILE_HEAD.glyph} aria-hidden="true" />
            </span>
          )
        }
        title={sessionTitle(summary)}
        meta={
          summary.recruitment && (
            <span>
              {ACADEMY_COPY.attachedRecruitment} :{' '}
              <Link href={ROUTES.recruitment(summary.recruitment.id)} className="underline">
                {summary.recruitment.name}
              </Link>
            </span>
          )
        }
        actions={
          <>
            {summary.inviteToken && <CopyInviteLink token={summary.inviteToken} />}
            {can.manage && summary.status !== AcademySessionStatuses.Running && (
              <LaunchPimButton
                sessionId={summary.id}
                awaitingRecruitment={summary.awaitingRecruitment}
              />
            )}
          </>
        }
      />

      <FileTabs
        surface="session"
        label={ACADEMY_COPY.title}
        tabs={[
          {
            value: 'overview',
            label: SESSION_FILE_COPY.tabOverview,
            icon: 'sheet',
            render: () => <OverviewTab />,
          },
          {
            value: 'juniors',
            label: ACADEMY_COPY.tabJuniors,
            icon: 'members',
            render: () => <JuniorsTab />,
          },
          {
            value: 'presences',
            label: ACADEMY_COPY.tabPresences,
            icon: 'checkbox',
            render: () => <PresencesTab />,
          },
          {
            value: 'calendar',
            label: ACADEMY_COPY.tabCalendar,
            icon: 'meetings',
            render: () => <CalendarTab />,
          },
          {
            value: 'glossary',
            label: ACADEMY_COPY.tabGlossary,
            icon: 'glossary',
            render: () => <GlossaryTab />,
          },
          {
            value: 'admin',
            label: STEERING_COPY.tab,
            icon: 'settings',
            visible: can.lead,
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

      <SessionDrawers />
      {flow === 'reviews' && (
        <ReviewFlow
          queue={reviewQueue(session.juniors, can.viewerId)}
          fields={fields.review}
          onClose={closeFlow}
        />
      )}
      {flow === 'decisions' && (
        <DecisionFlow queue={decisionQueue(session.juniors)} onClose={closeFlow} />
      )}
    </div>
  )
}

export interface SessionPanelProps {
  detail: SessionDetail
  fields: SessionFields
  can: SessionRights
  calendar: SessionCalendar
  periods: PeriodView[]
  presences: PresenceTally[]
  absences: SessionAbsenceView[]
  comments: CommentView[]
  hasCandidates: boolean
  activity: ActivityEntry[]
}

/**
 * Academy session file head
 * @param {SessionDetail} detail - Session resolved server-side
 * @param {SessionFields} fields - Declarations of the forms
 * @param {SessionRights} can - What the viewer may do
 * @param {SessionCalendar} calendar - Calendar window
 * @param {PeriodView[]} periods - Dated periods of the promotion
 * @param {PresenceTally[]} presences - Answers of each junior
 * @param {SessionAbsenceView[]} absences - Declared absences
 * @param {CommentView[]} comments - Remarks left on the promotion
 * @param {boolean} hasCandidates - Moderator still to take in
 * @param {ActivityEntry[]} activity - Journal entries
 * @return {JSX.Element}
 */

export const SessionPanel = ({
  detail,
  fields,
  can,
  calendar,
  periods,
  presences,
  absences,
  comments,
  hasCandidates,
  activity,
}: SessionPanelProps) => (
  <SessionFileProvider
    detail={detail}
    fields={fields}
    can={can}
    calendar={calendar}
    periods={periods}
    presences={presences}
    absences={absences}
    comments={comments}
    hasCandidates={hasCandidates}
  >
    <SessionBody activity={activity} />
  </SessionFileProvider>
)
