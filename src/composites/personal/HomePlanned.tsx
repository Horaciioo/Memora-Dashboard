import Link from '@/components/elements/navigation/AppLink'

import { CalendarEntryFace } from '@/composites/calendar/CalendarEntryFace'
import { Section } from '@/components/structures/page/Section'
import { HOME_SETTINGS } from '@/declarations/configurations/settings'
import { ROUTES } from '@/declarations/navigation'
import { PERSONAL_COPY } from '@/declarations/personal/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { HOME_PLAN } from '@/declarations/ui/variants'
import type { HomePlanned as PlannedEntry } from '@/types/people/personal'
import { cn } from '@/utils/classnames'
import { formatClock, formatShortDay } from '@/utils/format/time/dates'
import { startOfDay } from '@/utils/format/time/days'

// Already started entries are ongoing, not dated in the past
const dayLabel = (iso: string): string =>
  new Date(iso) < startOfDay(new Date()) ? PERSONAL_COPY.plannedOngoing : formatShortDay(iso)

export interface HomePlannedProps {
  entries: PlannedEntry[]
}

/**
 * What the calendar plans next, one line after the other, the rest left to the calendar
 * @param {PlannedEntry[]} entries - Coming entries, one more than shown at most
 * @return {JSX.Element}
 */

export const HomePlanned = ({ entries }: HomePlannedProps) => {
  const shown = entries.slice(0, HOME_SETTINGS.plannedMax)
  const next = entries[HOME_SETTINGS.plannedMax]
  // Same day, same small label above
  const groups = shown.reduce<{ label: string; items: PlannedEntry[] }[]>((acc, entry) => {
    const label = dayLabel(entry.startsAt)
    const last = acc[acc.length - 1]
    if (last?.label === label) last.items.push(entry)
    else acc.push({ label, items: [entry] })
    return acc
  }, [])
  const ChevronIcon = ICONS.next
  const SpotIcon = ICONS.meetings
  const CheckIcon = ICONS.picked

  return (
    <Section title={PERSONAL_COPY.plannedTitle} bare>
      {shown.length === 0 ? (
        <p className={HOME_PLAN.empty}>{PERSONAL_COPY.plannedEmpty}</p>
      ) : (
        <div className={HOME_PLAN.list}>
          {groups.map((group) => (
            <div key={group.label} className={HOME_PLAN.group}>
              <span className={HOME_PLAN.when}>{group.label}</span>
              {group.items.map((entry) => (
                <Link
                  key={entry.id}
                  href={ROUTES.calendarEvent(entry.id)}
                  className={HOME_PLAN.row}
                >
                  {entry.isDone ? (
                    <CheckIcon className={HOME_PLAN.glyph} aria-hidden="true" />
                  ) : entry.face ? (
                    <CalendarEntryFace face={entry.face} size="xs" />
                  ) : (
                    <SpotIcon className={HOME_PLAN.glyph} aria-hidden="true" />
                  )}
                  <span className={cn(HOME_PLAN.title, entry.isDone && HOME_PLAN.titleDone)}>
                    {entry.title}
                  </span>
                  {!entry.allDay && (
                    <span className={HOME_PLAN.whenExact}>{formatClock(entry.startsAt)}</span>
                  )}
                  <ChevronIcon className={HOME_PLAN.chevron} aria-hidden="true" />
                </Link>
              ))}
            </div>
          ))}
          {next && (
            <Link href={ROUTES.calendarDay(next.startsAt.slice(0, 10))} className={HOME_PLAN.more}>
              {PERSONAL_COPY.plannedMore}
              <ChevronIcon className={HOME_PLAN.glyph} aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
    </Section>
  )
}
