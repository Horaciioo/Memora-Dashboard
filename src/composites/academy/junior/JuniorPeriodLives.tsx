'use client'

import { useState } from 'react'
import type { CSSProperties } from 'react'

import { JuniorLivesTally } from '@/composites/academy/junior/JuniorLivesTally'
import { DotMark } from '@/components/elements/display/text/Dotted'
import { RecordCard } from '@/components/structures/data/lists/RecordCard'
import { Status } from '@/components/elements/display/Status'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { PRESENCE_OUTCOME_REGISTRY } from '@/declarations/academy/registries'
import { PIM_PERIOD_REGISTRY } from '@/declarations/academy/timeline'
import { ACADEMY_SETTINGS } from '@/declarations/configurations/settings'
import { LIVE_PLATFORM_REGISTRY } from '@/declarations/lives/registries'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { ACCOMPANIED_LIVES, RECORD_CARDS } from '@/declarations/ui/variants'
import type { PeriodLives } from '@/core/lib/academy/periods/livePeriods'
import { cn } from '@/utils/classnames'
import { formatDay, formatHourMark } from '@/utils/format/time/dates'

/**
 * Foldable lives of one period
 * @param {PeriodLives} group - Period & its lives
 * @return {JSX.Element}
 */

export const JuniorPeriodLives = ({ group }: { group: PeriodLives }) => {
  // Running period opens first
  const [open, setOpen] = useState(group.state === 'current')
  const Chevron = ICONS.expand
  const upcoming = group.state === 'upcoming'

  return (
    <div className={cn(ACCOMPANIED_LIVES.root, upcoming && ACCOMPANIED_LIVES.rootUpcoming)}>
      <button
        type="button"
        disabled={upcoming}
        aria-expanded={open && !upcoming}
        onClick={() => setOpen((value) => !value)}
        className={ACCOMPANIED_LIVES.head}
      >
        <span className={ACCOMPANIED_LIVES.titleRow}>
          <span className={ACCOMPANIED_LIVES.label}>
            {ACADEMY_COPY.livesPeriodTitle(PIM_PERIOD_REGISTRY.get(group.key).label)}
          </span>
          <Chevron
            className={cn(ACCOMPANIED_LIVES.chevron, open && ACCOMPANIED_LIVES.chevronOpen)}
            aria-hidden="true"
          />
        </span>
        {open && group.lives.length > 0 && <JuniorLivesTally lives={group.lives} />}
      </button>
      {open &&
        !upcoming &&
        (group.lives.length === 0 ? (
          <p className={ACCOMPANIED_LIVES.empty}>{ACADEMY_COPY.livesEmpty}</p>
        ) : (
          <ul
            className={RECORD_CARDS.grid}
            style={{ '--reveal-step': `${ACADEMY_SETTINGS.revealStepMs}ms` } as CSSProperties}
          >
            {group.lives.map((live, index) => {
              const Glyph = ICONS[LIVE_PLATFORM_REGISTRY.get(live.platform).icon]
              const outcome = PRESENCE_OUTCOME_REGISTRY.get(live.outcome)

              return (
                <li
                  key={live.liveId}
                  className="reveal-row"
                  style={
                    {
                      '--reveal-index': Math.min(index, ACADEMY_SETTINGS.revealMaxSteps),
                    } as CSSProperties
                  }
                >
                  <RecordCard
                    glyph={<Glyph className={RECORD_CARDS.glyph} aria-hidden="true" />}
                    title={live.creator}
                    meta={[
                      live.title,
                      <>
                        {formatDay(live.startsAt)}
                        {live.availableFrom && live.availableTo && (
                          <>
                            <DotMark />
                            {ACADEMY_COPY.livesHours(
                              formatHourMark(live.availableFrom),
                              formatHourMark(live.availableTo)
                            )}
                          </>
                        )}
                      </>,
                    ]}
                  >
                    <Status label={outcome.label} tone={outcome.tone} icon={outcome.icon} />
                  </RecordCard>
                </li>
              )
            })}
          </ul>
        ))}
    </div>
  )
}
