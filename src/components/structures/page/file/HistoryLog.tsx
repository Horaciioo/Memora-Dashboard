import { Status } from '@/components/elements/display/Status'
import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { ActivityTimeline } from '@/components/structures/data/timelines/ActivityTimeline'
import type { ActivityEntry } from '@/core/services/system/activity/ActivityService'

export interface HistoryLogProps {
  entries: ActivityEntry[]
  emptyTitle: string
  emptyDescription: string
}

/**
 * Journal lines or empty state
 * @param {HistoryLogProps} props - Entries & copy
 * @return {JSX.Element}
 */

export const HistoryLog = ({ entries, emptyTitle, emptyDescription }: HistoryLogProps) =>
  entries.length === 0 ? (
    <EmptyState
      figure="notes"
      title={emptyTitle}
      description={emptyDescription}
      action={<Status label={emptyTitle} tone="neutral" />}
    />
  ) : (
    <ActivityTimeline entries={entries} />
  )
