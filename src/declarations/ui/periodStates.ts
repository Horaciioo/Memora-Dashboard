import type { TimelineState } from '@/components/structures/data/timelines/Timeline'
import { PERIOD_TIMELINE_COPY } from '@/declarations/ui/copy'
import type { Tone } from '@/declarations/ui/theme/shared'

// Wording & tone of each state
export const PERIOD_STATES: Record<TimelineState, { label: string; tone: Tone }> = {
  done: { label: PERIOD_TIMELINE_COPY.done, tone: 'success' },
  current: { label: PERIOD_TIMELINE_COPY.current, tone: 'info' },
  late: { label: PERIOD_TIMELINE_COPY.late, tone: 'danger' },
  upcoming: { label: PERIOD_TIMELINE_COPY.upcoming, tone: 'neutral' },
}
