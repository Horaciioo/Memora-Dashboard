import { Status } from '@/components/elements/display/Status'
import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { ActivityTimeline } from '@/components/structures/data/timelines/ActivityTimeline'
import { Section } from '@/components/structures/page/Section'
import { MEMBER_COPY } from '@/declarations/members/copy'
import type { ActivityEntry } from '@/core/services/system/activity/ActivityService'

export interface LogEmpty {
  title: string
  description: string
}

interface ActivityLogSectionProps {
  entries: ActivityEntry[]
  empty: LogEmpty
}

/**
 * Journal entries or its empty state
 * @param {Object} props - Journal
 * @param {ActivityEntry[]} props.entries - Entries
 * @param {LogEmpty} props.empty - Copy shown without entries
 * @return {JSX.Element}
 */

export const ActivityLogSection = ({ entries, empty }: ActivityLogSectionProps) => (
  <Section
    title={MEMBER_COPY.tabLogs}
    maturity="beta"
    raised={entries.length > 0}
    bare={entries.length === 0}
  >
    {entries.length === 0 ? (
      <EmptyState
        figure="notes"
        title={empty.title}
        description={empty.description}
        action={<Status label={empty.title} tone="neutral" />}
      />
    ) : (
      <ActivityTimeline entries={entries} />
    )}
  </Section>
)
