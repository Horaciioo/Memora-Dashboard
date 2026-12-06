'use client'

import { FileTabs } from '@/components/structures/page/file/FileTabs'
import { HistoryPanel } from '@/composites/recruitment/history/HistoryPanel'
import {
  RecruitmentsPanel,
  type RecruitmentsPanelProps,
} from '@/composites/recruitment/RecruitmentsPanel'
import { HISTORY_COPY } from '@/declarations/recruitment/historyCopy'

/**
 * Recruitment sessions page
 * @param {RecruitmentsPanelProps} props - Sessions
 * @return {JSX.Element}
 */

export const RecruitmentsView = (props: RecruitmentsPanelProps) => {
  // Nobody below Responsable reads the archives
  if (!props.canManage) return <RecruitmentsPanel {...props} />

  return (
    <FileTabs
      surface="recruitments"
      label={HISTORY_COPY.tabsLabel}
      tabs={[
        {
          value: 'sessions',
          label: HISTORY_COPY.tabSessions,
          icon: 'recruitment',
          render: () => <RecruitmentsPanel {...props} />,
        },
        {
          value: 'history',
          label: HISTORY_COPY.tabHistory,
          icon: 'history',
          render: () => <HistoryPanel />,
        },
      ]}
    />
  )
}
