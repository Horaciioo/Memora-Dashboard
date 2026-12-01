import { SegmentedControl } from '@/components/elements/actions/SegmentedControl'
import { ActivityLogSection } from '@/composites/members/file/tabs/ActivityLogSection'
import type { LogEmpty } from '@/composites/members/file/tabs/ActivityLogSection'
import { MemberModerationView } from '@/composites/lives/MemberModerationView'
import type { ActivityEntry } from '@/core/services/system/activity/ActivityService'
import { MEMBER_COPY } from '@/declarations/members/copy'
import { MEMBER_MODERATION_COPY } from '@/declarations/lives/moderation'
import { PLAY_MEMBER_COPY } from '@/declarations/play/admin'
import { MEMBER_MODERATION } from '@/declarations/ui/variants'
import type { MemberModerationView as MemberModerationViewData } from '@/types/live/moderation'

// Views of the logs tab
export type LogView = 'activity' | 'moderation' | 'play'

// Empty journal copy
const MEMBER_LOG_EMPTY: LogEmpty = {
  title: MEMBER_COPY.logsEmptyTitle,
  description: MEMBER_COPY.logsEmptyDescription,
}
const PLAY_LOG_EMPTY: LogEmpty = {
  title: PLAY_MEMBER_COPY.logsEmptyTitle,
  description: PLAY_MEMBER_COPY.logsEmptyDescription,
}

interface LogsTabProps {
  view: LogView
  onViewChange: (view: LogView) => void
  accountId: string
  activity: ActivityEntry[]
  playActivity: ActivityEntry[]
  moderation?: MemberModerationViewData | null
  canReadLogs: boolean
  canOpenReports: boolean
  canDeleteLives: boolean
}

/**
 * Member journals
 * @param {Object} props - Tab
 * @param {LogView} props.view - Open view
 * @param {(view: LogView) => void} props.onViewChange - Switches view
 * @param {string} props.accountId - Member id
 * @param {ActivityEntry[]} props.activity - Activity journal
 * @param {ActivityEntry[]} props.playActivity - Play journal
 * @param {MemberModerationViewData | null} [props.moderation] - Moderation history
 * @param {boolean} props.canReadLogs - Viewer may read journals
 * @param {boolean} props.canOpenReports - Viewer may open reports
 * @param {boolean} props.canDeleteLives - Viewer may delete lives
 * @return {JSX.Element}
 */

export const LogsTab = ({
  view,
  onViewChange,
  accountId,
  activity,
  playActivity,
  moderation,
  canReadLogs,
  canOpenReports,
  canDeleteLives,
}: LogsTabProps) => {
  // Views viewer may open
  const views: { value: LogView; label: string }[] = [
    ...(moderation !== undefined
      ? [{ value: 'moderation' as const, label: MEMBER_MODERATION_COPY.viewModeration }]
      : []),
    ...(canReadLogs
      ? [
          { value: 'activity' as const, label: MEMBER_MODERATION_COPY.viewActivity },
          { value: 'play' as const, label: PLAY_MEMBER_COPY.logsView },
        ]
      : []),
  ]

  const content = {
    moderation: () =>
      moderation !== undefined && (
        <MemberModerationView
          view={moderation}
          canOpenReports={canOpenReports}
          canDelete={canDeleteLives}
          accountId={accountId}
        />
      ),
    activity: () => <ActivityLogSection entries={activity} empty={MEMBER_LOG_EMPTY} />,
    play: () => <ActivityLogSection entries={playActivity} empty={PLAY_LOG_EMPTY} />,
  }[view]

  return (
    <div className={MEMBER_MODERATION.stack}>
      {views.length > 1 && (
        <div className={MEMBER_MODERATION.switch}>
          <SegmentedControl
            label={MEMBER_MODERATION_COPY.views}
            value={view}
            onChange={onViewChange}
            options={views}
          />
        </div>
      )}
      {content()}
    </div>
  )
}
