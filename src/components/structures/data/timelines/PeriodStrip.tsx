import { Status } from '@/components/elements/display/Status'
import type { PeriodTimelineGroup } from '@/components/structures/data/timelines/PeriodTimeline'
import { PERIOD_STATES } from '@/declarations/ui/periodStates'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { PERIOD_TIMELINE } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface PeriodStripProps {
  groups: PeriodTimelineGroup[]
  label: string
  selected: string
  onSelect: (id: string) => void
}

/**
 * Horizontal frieze of the periods
 * @param {PeriodTimelineGroup[]} groups - Periods in running order
 * @param {string} label - Accessible name
 * @param {string} selected - Period shown below
 * @param {(id: string) => void} onSelect - Picks a period
 * @return {JSX.Element}
 */

export const PeriodStrip = ({ groups, label, selected, onSelect }: PeriodStripProps) => (
  <ol className={PERIOD_TIMELINE.strip} aria-label={label}>
    {groups.map((group) => {
      const Glyph = ICONS[group.state === 'done' ? 'check' : group.icon]

      return (
        <li key={group.id} className={PERIOD_TIMELINE.stop}>
          <span
            aria-hidden="true"
            className={cn(PERIOD_TIMELINE.link, group.state === 'done' && PERIOD_TIMELINE.linkDone)}
          />
          <button
            type="button"
            aria-pressed={group.id === selected}
            onClick={() => onSelect(group.id)}
            // A dragged chip opens the period
            onDragEnter={() => onSelect(group.id)}
            className={cn(
              PERIOD_TIMELINE.pick,
              group.id === selected && PERIOD_TIMELINE.pickSelected
            )}
          >
            <Glyph
              // Remount replays the pop
              key={String(group.id === selected)}
              className={cn(
                PERIOD_TIMELINE.glyph,
                PERIOD_TIMELINE.tint[group.state],
                group.id === selected && PERIOD_TIMELINE.glyphSelected
              )}
              aria-hidden="true"
            />
            <span className={cn(PERIOD_TIMELINE.stopName, PERIOD_TIMELINE.nameState[group.state])}>
              {group.title}
            </span>
            <span className={PERIOD_TIMELINE.stopStatus}>
              <Status
                label={PERIOD_STATES[group.state].label}
                tone={PERIOD_STATES[group.state].tone}
              />
            </span>
          </button>
        </li>
      )
    })}
  </ol>
)
