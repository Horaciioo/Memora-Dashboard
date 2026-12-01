import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { accentPaint, accentVars } from '@/declarations/ui/theme/accents'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'
import { CalendarKinds } from '@/utils/constants/organisation/calendar'
import { toDayKey } from '@/utils/format/domains/calendar'
import { cn } from '@/utils/classnames'

interface DayProps {
  board: CalendarBoardState
  dayKey: string
}

/**
 * Zones under one day
 * @param {Object} props - Day
 * @param {CalendarBoardState} props.board - Board state
 * @param {string} props.dayKey - ISO day
 * @return {JSX.Element | null}
 */

export const ZoneBands = ({ board, dayKey }: DayProps) => {
  const zones = board.index.entriesOf(dayKey, CalendarKinds.Zone)
  if (zones.length === 0) return null

  return (
    <span className={CALENDAR_STYLES.zoneLayer} aria-hidden="true">
      {zones.map((zone) => {
        const paint = accentPaint(zone.accent, 'neutral')

        return (
          <span
            key={zone.id}
            className={cn(CALENDAR_STYLES.zoneBand, paint.soft)}
            style={paint.style}
          />
        )
      })}
    </span>
  )
}

/**
 * Zone labels on one day
 * @param {Object} props - Day
 * @param {CalendarBoardState} props.board - Board state
 * @param {string} props.dayKey - ISO day
 * @return {JSX.Element}
 */

export const ZoneLabels = ({ board, dayKey }: DayProps) => (
  <>
    {board.index
      .entriesOf(dayKey, CalendarKinds.Zone)
      .filter((zone) => toDayKey(zone.startsAt) === dayKey)
      .map((zone) => (
        <button
          key={zone.id}
          type="button"
          onClick={(event) =>
            board.dialogs.openEntry(zone, event.shiftKey || event.metaKey || event.ctrlKey)
          }
          style={accentVars(zone.accent, 'neutral')}
          className={cn(CALENDAR_STYLES.zoneLabel, accentPaint(zone.accent, 'neutral').text)}
        >
          {zone.title}
        </button>
      ))}
  </>
)
