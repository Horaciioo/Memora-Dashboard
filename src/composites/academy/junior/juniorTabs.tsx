import { HistoryLog } from '@/components/structures/page/file/HistoryLog'
import type { FileTab } from '@/components/structures/page/file/FileTabs'
import type { JuniorRights } from '@/composites/academy/junior/JuniorFileContext'
import { JuniorLives } from '@/composites/academy/junior/JuniorLives'
import { JuniorOverview } from '@/composites/academy/junior/JuniorOverview'
import { NotesTab } from '@/composites/academy/junior/NotesTab'
import { ObjectivesTab } from '@/composites/academy/junior/ObjectivesTab'
import { ProgressTab } from '@/composites/academy/junior/progress/ProgressTab'
import { ResignTab } from '@/composites/academy/junior/ResignTab'
import { ReviewsTab } from '@/composites/academy/junior/ReviewsTab'
import { SheetTab } from '@/composites/academy/junior/SheetTab'
import { RESIGNABLE_PHASES } from '@/core/lib/academy/journey/parkour'
import type { ActivityEntry } from '@/core/services/system/activity/ActivityService'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { FSI_TABS } from '@/declarations/academy/guides'
import { SESSION_FILE_COPY } from '@/declarations/ui/copy'
import { ACCOMPANIED_LIVES } from '@/declarations/ui/variants'
import type { TabSlug } from '@/declarations/navigation/tabRoutes'
import type { JuniorView } from '@/types/training/academy'

/**
 * Tabs of one junior file
 * @param {JuniorRights} can - What the viewer may do
 * @param {JuniorView} junior - Junior followed
 * @param {ActivityEntry[]} activity - Journal entries
 * @return {FileTab[]} - Tabs in display order
 */

export const juniorTabs = (
  can: JuniorRights,
  junior: JuniorView,
  activity: ActivityEntry[]
): FileTab<TabSlug<'junior'>>[] => [
  {
    value: FSI_TABS.informations,
    label: SESSION_FILE_COPY.tabOverview,
    icon: 'dashboard',
    render: () => <JuniorOverview />,
  },
  {
    value: FSI_TABS.sheet,
    label: ACADEMY_COPY.tabSheet,
    icon: 'sheet',
    render: () => <SheetTab />,
  },
  {
    value: FSI_TABS.presences,
    label: ACADEMY_COPY.tabPresences,
    icon: 'meetings',
    render: () => <JuniorLives />,
  },
  {
    value: FSI_TABS.trainings,
    label: ACADEMY_COPY.tabProgress,
    icon: 'academy',
    render: () => <ProgressTab />,
  },
  {
    value: FSI_TABS.objectives,
    label: can.readObjectives ? ACADEMY_COPY.tabObjectivesReviews : ACADEMY_COPY.tabReviews,
    icon: 'objective',
    render: () => (
      <div className={ACCOMPANIED_LIVES.groups}>
        {can.readObjectives && <ObjectivesTab />}
        <ReviewsTab />
      </div>
    ),
  },
  { value: FSI_TABS.notes, label: ACADEMY_COPY.tabNotes, icon: 'note', render: () => <NotesTab /> },
  {
    value: FSI_TABS.admin,
    label: ACADEMY_COPY.tabAdmin,
    icon: 'alert',
    danger: true,
    visible: can.lead && RESIGNABLE_PHASES.includes(junior.phase),
    render: () => <ResignTab />,
  },
  {
    value: FSI_TABS.logs,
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
]
