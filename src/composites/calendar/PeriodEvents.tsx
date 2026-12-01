'use client'

import { CalendarEntryFace } from '@/composites/calendar/CalendarEntryFace'
import { BrandLoader } from '@/components/elements/feedback/BrandLoader'
import { usePeriodEvents } from '@/core/hooks/data/work/usePeriodEvents'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { accentPaint } from '@/declarations/ui/theme/accents'
import { CALENDAR_DETAIL, SECTION_STYLES } from '@/declarations/ui/variants'
import type { CalendarEntry } from '@/types/organisation/calendar'
import { cn } from '@/utils/classnames'
import { periodLabel, timeOf, toDayKey } from '@/utils/format/domains/calendar'

export interface PeriodEventsProps {
  period: CalendarEntry
  sessionId?: string
  onOpen: (entry: CalendarEntry) => void
}

/**
 * Events held by a period, grouped by day
 * @param {CalendarEntry} period - Opened period
 * @param {string} [sessionId] - Academy session on screen
 * @param {(entry: CalendarEntry) => void} onOpen - Open one event
 * @return {JSX.Element}
 */

export const PeriodEvents = ({ period, sessionId, onOpen }: PeriodEventsProps) => {
  const { events, isLoading, hasFailed } = usePeriodEvents(period, sessionId)
  const firstDay = toDayKey(period.startsAt)
  const days = new Map<string, CalendarEntry[]>()

  // Started earlier, listed on the first day
  for (const event of events) {
    const opening = toDayKey(event.startsAt)
    const day = opening < firstDay ? firstDay : opening
    days.set(day, [...(days.get(day) ?? []), event])
  }

  return (
    <section className={CALENDAR_DETAIL.section}>
      <h3 className={SECTION_STYLES.title}>{CALENDAR_COPY.periodEventsTitle}</h3>
      {isLoading ? (
        <div className={CALENDAR_DETAIL.periodWait}>
          <BrandLoader variant="ink" />
        </div>
      ) : events.length === 0 ? (
        <p className={CALENDAR_DETAIL.none}>
          {hasFailed ? CALENDAR_COPY.periodEventsFailed : CALENDAR_COPY.periodEventsEmpty}
        </p>
      ) : (
        <div className={CALENDAR_DETAIL.periodDays}>
          {[...days].map(([day, listed]) => (
            <div key={day} className={CALENDAR_DETAIL.periodDay}>
              <h4 className={CALENDAR_DETAIL.periodDayTitle}>{periodLabel(day, 'day')}</h4>
              {listed.map((event) => {
                const paint = accentPaint(event.accent, event.muted ? 'neutral' : 'brand')

                return (
                  <button
                    key={event.id}
                    type="button"
                    style={paint.style}
                    className={cn(CALENDAR_DETAIL.periodEvent, paint.soft)}
                    onClick={() => onOpen(event)}
                  >
                    <span className={CALENDAR_DETAIL.periodEventTime}>
                      {event.allDay ? CALENDAR_COPY.allDayRow : timeOf(event.startsAt)}
                    </span>
                    {event.face && <CalendarEntryFace face={event.face} />}
                    <span className={CALENDAR_DETAIL.periodEventTitle}>{event.title}</span>
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
