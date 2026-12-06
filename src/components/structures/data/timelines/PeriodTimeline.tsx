'use client'

import { useState } from 'react'

import { Status } from '@/components/elements/display/Status'
import { PeriodStrip } from '@/components/structures/data/timelines/PeriodStrip'
import { Timeline } from '@/components/structures/data/timelines/Timeline'
import type { TimelineItem, TimelineState } from '@/components/structures/data/timelines/Timeline'
import { useTabSlide } from '@/core/hooks/interaction/layout/useTabSlide'
import { PERIOD_STATES } from '@/declarations/ui/periodStates'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import type { Tone } from '@/declarations/ui/theme/shared'
import { PERIOD_TIMELINE } from '@/declarations/ui/variants'

/**
 * One period of a timeline
 * @typedef {Object} PeriodTimelineGroup
 * @property {string} id - Period identifier
 * @property {string} title - Period name
 * @property {string} lead - What the period is for
 * @property {string | null} [dates] - Days it runs between
 * @property {IconName} icon - Glyph
 * @property {Tone} tone - Colour family
 * @property {TimelineState} state - Where the period stands
 * @property {TimelineItem[]} items - Its moments
 */

export interface PeriodTimelineGroup {
  id: string
  title: string
  lead: string
  dates?: string | null
  icon: IconName
  tone: Tone
  state: TimelineState
  items: TimelineItem[]
}

export interface PeriodTimelineProps {
  groups: PeriodTimelineGroup[]
  label: string
}

/**
 * Period opened by default
 * @param {PeriodTimelineGroup[]} groups - Periods in running order
 * @return {PeriodTimelineGroup | undefined} - Running one else next else last
 */

const runningOf = (groups: PeriodTimelineGroup[]) =>
  groups.find((group) => group.state === 'current' || group.state === 'late') ??
  groups.find((group) => group.state === 'upcoming') ??
  groups.at(-1)

/**
 * Timeline cut into periods
 * @param {PeriodTimelineGroup[]} groups - Periods in running order
 * @param {string} label - Accessible name
 * @return {JSX.Element | null}
 */

export const PeriodTimeline = ({ groups, label }: PeriodTimelineProps) => {
  const [picked, setPicked] = useState<string | null>(null)
  const group = groups.find((entry) => entry.id === picked) ?? runningOf(groups)
  const slide = useTabSlide(group ? groups.indexOf(group) : 0)

  if (!group) return null

  const status = PERIOD_STATES[group.state]

  return (
    <section className={PERIOD_TIMELINE.card}>
      <PeriodStrip groups={groups} label={label} selected={group.id} onSelect={setPicked} />
      <div key={group.id} className={slide}>
        <header className={PERIOD_TIMELINE.head}>
          <div className={PERIOD_TIMELINE.title}>
            <h3 className={PERIOD_TIMELINE.name}>{group.title}</h3>
            {group.dates && <span className={PERIOD_TIMELINE.dates}>{group.dates}</span>}
            <span className={PERIOD_TIMELINE.lead}>{group.lead}</span>
          </div>
          <Status label={status.label} tone={status.tone} />
        </header>
        <div className={PERIOD_TIMELINE.body}>
          <Timeline items={group.items} label={group.title} dashed />
        </div>
      </div>
    </section>
  )
}
