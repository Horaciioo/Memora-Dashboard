'use client'

import { FileTabs } from '@/components/structures/page/file/FileTabs'
import { usePageFocus } from '@/core/hooks/data/system/usePageFocus'
import { JuniorDrawers } from '@/composites/academy/junior/JuniorDrawers'
import {
  JuniorFileProvider,
  useJuniorState,
  type JuniorFields,
  type JuniorRights,
  type JuniorRows,
  type JuniorSurroundings,
} from '@/composites/academy/junior/JuniorFileContext'
import { juniorTabs } from '@/composites/academy/junior/juniorTabs'
import { JuniorComments } from '@/composites/academy/junior/rail/JuniorComments'
import { JuniorRail } from '@/composites/academy/junior/rail/JuniorRail'
import { DecisionFlow } from '@/composites/academy/review/DecisionFlow'
import { ReviewFlow } from '@/composites/academy/review/ReviewFlow'
import type { ActivityEntry } from '@/core/services/system/activity/ActivityService'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { FSI_TABS, GUIDE_BEACONS } from '@/declarations/academy/guides'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import { BEACON_ATTRIBUTE } from '@/declarations/ui/decor/beacons'
import { cn } from '@/utils/classnames'

/**
 * Identity box beside its tabs
 * @param {Object} props - Component props
 * @param {ActivityEntry[]} props.activity - Journal entries
 * @return {JSX.Element}
 */

const JuniorBody = ({ activity }: { activity: ActivityEntry[] }) => {
  const { file, can, fields, tab, setTab, flow, setFlow } = useJuniorState()
  const { junior } = file
  const closeFlow = () => setFlow(null)

  // Memora offers Junior help on open
  usePageFocus(
    junior.accountId !== can.viewerId && (can.manage || can.lead || can.writeNotes)
      ? { kind: 'junior', id: junior.id, label: junior.displayName }
      : null
  )

  return (
    <div className={MEMBER_FILE.layout} {...{ [BEACON_ATTRIBUTE]: GUIDE_BEACONS.fsiTabs }}>
      {/* Phone rail overview only */}
      <div className={cn(MEMBER_FILE.railStack, tab !== FSI_TABS.informations && 'hidden md:flex')}>
        <JuniorRail />
        <JuniorComments />
      </div>

      <div className={MEMBER_FILE.main}>
        <FileTabs
          label={ACADEMY_COPY.fileTitle}
          value={tab}
          onChange={setTab}
          tabs={juniorTabs(can, junior, activity)}
        />
      </div>

      <JuniorDrawers />
      {flow === 'reviews' && (
        <ReviewFlow queue={[junior]} fields={fields.review} onClose={closeFlow} />
      )}
      {flow === 'decisions' && <DecisionFlow queue={[junior]} onClose={closeFlow} />}
    </div>
  )
}

export interface JuniorFileProps {
  rows: JuniorRows
  surroundings: JuniorSurroundings
  fields: JuniorFields
  can: JuniorRights
  activity: ActivityEntry[]
}

/**
 * Individual follow-up file of one junior
 * @param {JuniorRows} rows - Rows resolved server-side
 * @param {JuniorSurroundings} surroundings - Promotion
 * @param {JuniorFields} fields - Declarations of the forms
 * @param {JuniorRights} can - What the viewer may do
 * @param {ActivityEntry[]} activity - Journal entries
 * @return {JSX.Element}
 */

export const JuniorFile = ({ rows, surroundings, fields, can, activity }: JuniorFileProps) => (
  <JuniorFileProvider rows={rows} surroundings={surroundings} fields={fields} can={can}>
    <JuniorBody activity={activity} />
  </JuniorFileProvider>
)
