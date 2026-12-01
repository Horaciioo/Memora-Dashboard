import { useMemo, useState } from 'react'

import { useCalendarFiltersStore } from '@/core/store/calendarFilters'
import type { CalendarUnit } from '@/utils/format/domains/calendar'
import { gridRange, shiftAnchor, toDayKey, unitGrid } from '@/utils/format/domains/calendar'

/**
 * Period cursor & days
 * @param {string} anchor - ISO day the grid opens on
 * @param {string | undefined} sessionId - Session bounding the board
 * @return {Object} - Period state & steppers
 */

export const useCalendarPeriod = (anchor: string, sessionId: string | undefined) => {
  // The span left on is remembered
  const [localUnit, setLocalUnit] = useState<CalendarUnit>('month')
  const { unit: storedUnit, setUnit: storeUnit } = useCalendarFiltersStore()
  const unit = sessionId ? localUnit : storedUnit
  const setUnit = sessionId ? setLocalUnit : storeUnit
  const [cursor, setCursor] = useState(anchor)
  // View mini month clicked from
  const [leftView, setLeftView] = useState<{ unit: CalendarUnit; cursor: string } | null>(null)

  const days = useMemo(() => unitGrid(cursor, unit), [cursor, unit])
  const range = useMemo(() => gridRange(days), [days])

  // Day number opens that day
  const openDay = (dayKey: string) => {
    setCursor(dayKey)
    setUnit('day')
  }

  // Same day twice returns left view
  const toggleDay = (dayKey: string) => {
    if (unit === 'day' && cursor === dayKey) {
      setCursor(leftView?.cursor ?? dayKey)
      setUnit(leftView?.unit ?? 'month')

      return
    }

    if (unit !== 'day') setLeftView({ unit, cursor })
    openDay(dayKey)
  }

  return {
    unit,
    setUnit,
    cursor,
    setCursor,
    days,
    range,
    openDay,
    toggleDay,
    goToday: () => setCursor(toDayKey(new Date())),
    stepPeriod: (amount: number) => setCursor((current) => shiftAnchor(current, unit, amount)),
  }
}

export type CalendarPeriod = ReturnType<typeof useCalendarPeriod>
