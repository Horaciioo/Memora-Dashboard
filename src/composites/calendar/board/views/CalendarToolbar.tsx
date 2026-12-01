import { Button } from '@/components/elements/actions/Button'
import { SelectMenu } from '@/components/elements/forms/selects/SelectMenu'
import { SearchFold } from '@/components/structures/data/lists/SearchFold'
import { CalendarSteps } from '@/composites/calendar/CalendarSteps'
import { MeetingRequest } from '@/composites/calendar/MeetingRequest'
import type { CalendarBoardState } from '@/composites/calendar/board/hooks/useCalendarBoard'
import { CalendarMobileBar } from '@/composites/calendar/mobile/CalendarMobileBar'
import { CALENDAR_MOBILE_UNITS, CALENDAR_UNITS } from '@/declarations/calendar/board'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { PAGE_OPTIONS_COPY } from '@/declarations/ui/copy'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'
import { periodLabel, shortPeriodLabel } from '@/utils/format/domains/calendar'

/**
 * Phone bar & desktop toolbar
 * @param {Object} props - Toolbar
 * @param {CalendarBoardState} props.board - Board state
 * @return {JSX.Element}
 */

export const CalendarToolbar = ({ board }: { board: CalendarBoardState }) => {
  const { period, filters, sessionId, canManage } = board

  // Menu values back to known view
  const pickUnit = (value: string) => {
    const next = CALENDAR_UNITS.find((entry) => entry.value === value)
    if (next) period.setUnit(next.value)
  }

  return (
    <>
      <CalendarMobileBar
        title={shortPeriodLabel(period.cursor, period.unit)}
        unit={period.unit}
        units={CALENDAR_MOBILE_UNITS}
        onUnit={period.setUnit}
        onStep={period.stepPeriod}
        railProps={sessionId ? undefined : board.sidebar}
      />

      <div className={CALENDAR_STYLES.toolbar}>
        <div className={CALENDAR_STYLES.toolbarMain}>
          <Button variant="toolbar" onClick={period.goToday}>
            {CALENDAR_COPY.today}
          </Button>
          <CalendarSteps onStep={period.stepPeriod} />
          <span className={CALENDAR_STYLES.period}>{periodLabel(period.cursor, period.unit)}</span>
        </div>
        <div className={CALENDAR_STYLES.toolbarTools}>
          <SearchFold
            label={CALENDAR_COPY.search}
            value={filters.search}
            onChange={filters.setSearch}
          />
          {!canManage && <MeetingRequest />}
          <SelectMenu
            options={CALENDAR_UNITS}
            value={period.unit}
            onChange={pickUnit}
            label={PAGE_OPTIONS_COPY.view}
            className={CALENDAR_STYLES.viewPicker}
          />
        </div>
      </div>
    </>
  )
}
