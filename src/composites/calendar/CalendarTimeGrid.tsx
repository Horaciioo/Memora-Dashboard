'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { DragEvent, PointerEvent, ReactNode } from 'react'

import { CalendarEntryChip } from '@/composites/calendar/CalendarEntryChip'
import { CALENDAR_COPY, WEEKDAY_LABELS } from '@/declarations/calendar/copy'
import { useIsMobileShell } from '@/core/hooks/interaction/layout/measure/useBreakpoint'
import { CALENDAR_SETTINGS } from '@/declarations/configurations/settings'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { CALENDAR_GRID_STYLES } from '@/declarations/ui/variants'
import type { CalendarEntry } from '@/types/organisation/calendar'
import { cn } from '@/utils/classnames'
import type { CalendarDay } from '@/utils/format/domains/calendar'
import {
  minuteLabel,
  minutesLabel,
  spanOnDay,
  toDayKey,
  weekdayOf,
} from '@/utils/format/domains/calendar'
import { placeInLanes } from '@/utils/lanes'
import { MINUTE_MS } from '@/utils/constants/time'

/**
 * Drawn rectangle
 * @typedef {Object} GridRange
 * @property {string} fromDay - First ISO day
 * @property {string} toDay - Last ISO day
 * @property {number} startMinute - Opening minute
 * @property {number} endMinute - Closing minute
 */

export interface GridRange {
  fromDay: string
  toDay: string
  startMinute: number
  endMinute: number
}

export interface CalendarTimeGridProps {
  days: CalendarDay[]
  // Timed events only
  entries: CalendarEntry[]
  // Grid template of the columns
  columns: string
  canManage: boolean
  selection: string[]
  onDraw: (range: GridRange) => void
  onSelectMany: (ids: string[]) => void
  onMove: (entry: CalendarEntry, dayKey: string, startMinute: number) => void
  onOpen: (entry: CalendarEntry, additive: boolean) => void
  // Zone titles laid across the days, behind the boxes
  zoneTitles?: ReactNode
  // Day under the pointer
  onHoverDay?: (dayKey: string | null) => void
}

// Grid window
const DAY_START = CALENDAR_SETTINGS.dayStartHour * 60
const DAY_END = (CALENDAR_SETTINGS.dayEndHour + 1) * 60
const DAY_SPAN = DAY_END - DAY_START
const ROW = CALENDAR_SETTINGS.rowMinutes
const STEP = CALENDAR_SETTINGS.stepMinutes

// Under this
const COMPACT_MINUTES = ROW / 2

// Roll-calls keep room for their words
const ROLL_CALL_MINUTES = ROW * 1.5

// Clock refresh
const NOW_TICK_MS = MINUTE_MS

// Minute to height share
const topPercent = (minute: number): number => ((minute - DAY_START) / DAY_SPAN) * 100
const spanPercent = (minutes: number): number => (minutes / DAY_SPAN) * 100
const clamp = (minute: number): number => Math.min(Math.max(minute, DAY_START), DAY_END)

// Off-window entries pin to an edge
const fitInWindow = (start: number, end: number): { startMinute: number; endMinute: number } => {
  const startMinute = Math.min(clamp(start), DAY_END - COMPACT_MINUTES)

  return { startMinute, endMinute: Math.max(clamp(end), startMinute + COMPACT_MINUTES) }
}

// Step snap
const snap = (minute: number): number => clamp(Math.round(minute / STEP) * STEP)

// Row opening minute
const rowOf = (minute: number): number =>
  Math.min(
    Math.max(Math.floor((minute - DAY_START) / ROW) * ROW + DAY_START, DAY_START),
    DAY_END - ROW
  )

/**
 * Day and minute under a pointer
 * @param {PointerEvent | DragEvent} event - Board event
 * @return {{ day: string, minute: number } | null} - Null off a column
 */

const pointOf = (
  event: PointerEvent<HTMLElement> | DragEvent<HTMLElement>
): { day: string; minute: number } | null => {
  const column = (event.target as HTMLElement).closest<HTMLElement>('[data-grid-day]')
  const day = column?.dataset.gridDay
  if (!column || !day) return null

  const bounds = column.getBoundingClientRect()

  return { day, minute: DAY_START + ((event.clientY - bounds.top) / bounds.height) * DAY_SPAN }
}

/**
 * Rectangle between two cells
 * @param {Object} anchor - Drag start cell
 * @param {string} anchor.day - ISO day
 * @param {number} anchor.minute - Row minute
 * @param {Object} current - Cell under pointer
 * @param {string} current.day - ISO day
 * @param {number} current.minute - Row minute
 * @return {GridRange} - Whole rows covered
 */

const toRange = (
  anchor: { day: string; minute: number },
  current: { day: string; minute: number }
): GridRange => ({
  fromDay: anchor.day <= current.day ? anchor.day : current.day,
  toDay: anchor.day <= current.day ? current.day : anchor.day,
  startMinute: Math.min(anchor.minute, current.minute),
  endMinute: Math.min(Math.max(anchor.minute, current.minute) + ROW, DAY_END),
})

/**
 * Timed entry placed on one day
 * @typedef {Object} DayItem
 * @property {CalendarEntry} entry - Entry
 * @property {number} startMinute - Clipped start
 * @property {number} endMinute - Clipped end
 */

interface DayItem {
  entry: CalendarEntry
  startMinute: number
  endMinute: number
}

/**
 * Day and week board
 * @param {CalendarTimeGridProps} props - Days
 * @return {JSX.Element}
 */

export const CalendarTimeGrid = ({
  days,
  entries,
  columns,
  canManage,
  selection,
  onDraw,
  onSelectMany,
  onMove,
  onOpen,
  zoneTitles,
  onHoverDay,
}: CalendarTimeGridProps) => {
  const [drawn, setDrawn] = useState<{
    anchor: { day: string; minute: number }
    current: { day: string; minute: number }
  } | null>(null)
  const [dragged, setDragged] = useState<CalendarEntry | null>(null)
  const [dropDay, setDropDay] = useState<string | null>(null)
  const [now, setNow] = useState(() => new Date())
  const AddIcon = ICONS.add
  const isMobile = useIsMobileShell()
  const openingRef = useRef<HTMLDivElement | null>(null)

  // Moving clock
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), NOW_TICK_MS)

    return () => window.clearInterval(timer)
  }, [])

  const todayKey = toDayKey(now)
  const nowMinute = now.getHours() * 60 + now.getMinutes()
  const showsNow = nowMinute >= DAY_START && nowMinute <= DAY_END
  const range = drawn ? toRange(drawn.anchor, drawn.current) : null

  const rows = useMemo(
    () => Array.from({ length: Math.ceil(DAY_SPAN / ROW) }, (_, index) => DAY_START + index * ROW),
    []
  )

  // Entries clipped per day
  const byDay = useMemo(() => {
    const buckets = new Map<string, DayItem[]>()

    for (const day of days) {
      buckets.set(
        day.key,
        entries
          .filter(
            (entry) =>
              toDayKey(entry.startsAt) <= day.key &&
              (entry.endsAt ? toDayKey(entry.endsAt) : toDayKey(entry.startsAt)) >= day.key
          )
          .flatMap((entry) => {
            const span = spanOnDay(entry.startsAt, entry.endsAt, day.key, ROW)
            // Ended at midnight
            if (toDayKey(entry.startsAt) < day.key && span.endMinute <= 1) return []
            const end = entry.rollCall
              ? Math.max(span.endMinute, span.startMinute + ROLL_CALL_MINUTES)
              : span.endMinute

            return [{ entry, ...fitInWindow(span.startMinute, end) }]
          })
      )
    }

    return buckets
  }, [days, entries])

  // Opens on the hour that matters: an hour before now, else before the first entry
  const firstDay = days[0]?.key
  useEffect(() => {
    const mark = openingRef.current
    if (!mark) return
    if (isMobile) return mark.scrollIntoView({ block: 'start' })

    // Desktop moves the card alone, never the page
    const scroller = mark.closest<HTMLElement>('[data-grid-scroller]')
    if (scroller) scroller.scrollTop = mark.offsetTop
  }, [isMobile, firstDay, days.length])

  const startOf = (dayKey: string) => (byDay.get(dayKey) ?? []).map((item) => item.startMinute)
  const openingMinute = days.some((day) => day.key === todayKey)
    ? nowMinute
    : Math.min(...days.flatMap((day) => startOf(day.key)), DAY_START + 2 * ROW)
  const openingTop = topPercent(clamp(openingMinute - ROW))

  const startDrawing = (event: PointerEvent<HTMLDivElement>) => {
    if (!canManage || event.button !== 0) return
    // Cards keep their click
    if ((event.target as HTMLElement).closest('button')) return

    const point = pointOf(event)
    if (!point) return

    event.preventDefault()
    const cell = { day: point.day, minute: rowOf(point.minute) }
    setDrawn({ anchor: cell, current: cell })
  }

  const extendDrawing = (event: PointerEvent<HTMLDivElement>) => {
    if (!drawn) return

    const point = pointOf(event)
    if (point)
      setDrawn({ anchor: drawn.anchor, current: { day: point.day, minute: rowOf(point.minute) } })
  }

  // Editable events under a rectangle
  const entriesIn = ({ fromDay, toDay, startMinute, endMinute }: GridRange): string[] => {
    const caught = days
      .filter((day) => day.key >= fromDay && day.key <= toDay)
      .flatMap((day) => byDay.get(day.key) ?? [])
      .filter(
        (item) =>
          !item.entry.readOnly && item.startMinute < endMinute && item.endMinute > startMinute
      )
      .map((item) => item.entry.id)

    return [...new Set(caught)]
  }

  const commitDrawing = () => {
    if (!drawn || !range) return

    setDrawn(null)

    // A drag across events selects them, a plain click or an empty stretch creates
    const swept =
      drawn.anchor.day !== drawn.current.day || drawn.anchor.minute !== drawn.current.minute
    const caught = swept ? entriesIn(range) : []

    if (caught.length > 0) return onSelectMany(caught)

    onDraw(range)
  }

  const dropEntry = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const point = pointOf(event)

    // Length kept
    if (dragged && point) {
      const length = dragged.endsAt
        ? (new Date(dragged.endsAt).getTime() - new Date(dragged.startsAt).getTime()) / MINUTE_MS
        : ROW
      const startMinute = Math.max(
        Math.min(snap(point.minute), DAY_END - Math.min(length, DAY_SPAN)),
        DAY_START
      )

      onMove(dragged, point.day, startMinute)
    }

    setDragged(null)
    setDropDay(null)
  }

  const clickDay = (dayKey: string, startMinute: number) =>
    onDraw({
      fromDay: dayKey,
      toDay: dayKey,
      startMinute,
      endMinute: Math.min(startMinute + CALENDAR_SETTINGS.defaultDurationMinutes, DAY_END),
    })

  return (
    <>
      <div
        className={cn(CALENDAR_GRID_STYLES.board, columns, drawn && CALENDAR_GRID_STYLES.painting)}
        onPointerDown={startDrawing}
        onPointerMove={extendDrawing}
        onPointerUp={commitDrawing}
        onPointerCancel={() => setDrawn(null)}
        onPointerLeave={commitDrawing}
        onDragOver={(event) => {
          const point = pointOf(event)
          if (!dragged || !point) return

          event.preventDefault()
          setDropDay(point.day)
        }}
        onDrop={dropEntry}
        onMouseLeave={() => onHoverDay?.(null)}
      >
        {zoneTitles}
        <div
          ref={openingRef}
          aria-hidden="true"
          className={CALENDAR_GRID_STYLES.opening}
          style={{ top: `${openingTop}%` }}
        />
        <div className={CALENDAR_GRID_STYLES.hourColumn}>
          {rows.map((minute) => (
            <div
              key={minute}
              className={cn(CALENDAR_GRID_STYLES.hourCell, CALENDAR_GRID_STYLES.rowHeight)}
            >
              <span className={CALENDAR_GRID_STYLES.hourLabel}>{minuteLabel(minute)}</span>
            </div>
          ))}
        </div>

        {days.map((day) => {
          const isToday = day.key === todayKey
          const isPast = day.key < todayKey
          const placed = placeInLanes(byDay.get(day.key) ?? [])
          const isDrawnOn = range !== null && day.key >= range.fromDay && day.key <= range.toDay

          return (
            <div
              key={day.key}
              data-grid-day={day.key}
              onMouseEnter={() => onHoverDay?.(day.key)}
              className={cn(
                CALENDAR_GRID_STYLES.dayColumn,
                isToday && CALENDAR_GRID_STYLES.dayColumnToday,
                dropDay === day.key && CALENDAR_GRID_STYLES.dropTarget
              )}
            >
              {rows.map((minute) => (
                <div
                  key={minute}
                  className={cn(CALENDAR_GRID_STYLES.rowLine, CALENDAR_GRID_STYLES.rowHeight)}
                >
                  {canManage && (
                    <button
                      type="button"
                      aria-label={`${CALENDAR_COPY.add}, ${WEEKDAY_LABELS[weekdayOf(day.key)]} ${minuteLabel(minute)}`}
                      className={CALENDAR_GRID_STYLES.cellAdd}
                      onClick={() => clickDay(day.key, minute)}
                    >
                      <AddIcon className={CALENDAR_GRID_STYLES.cellAddIcon} aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}

              {(isPast || (isToday && showsNow)) && (
                <div
                  className={CALENDAR_GRID_STYLES.past}
                  style={{
                    top: 0,
                    height: `${isPast ? 100 : Math.max(topPercent(nowMinute), 0)}%`,
                  }}
                />
              )}

              <div className={CALENDAR_GRID_STYLES.entryLayer}>
                {placed.map(({ item, lane, lanes }) => (
                  <div
                    key={item.entry.id}
                    className={cn(
                      CALENDAR_GRID_STYLES.entrySeat,
                      dragged?.id === item.entry.id && CALENDAR_GRID_STYLES.entryDragging
                    )}
                    style={{
                      top: `${topPercent(item.startMinute)}%`,
                      height: `${spanPercent(item.endMinute - item.startMinute)}%`,
                      left: `${(lane / lanes) * 100}%`,
                      width: `${100 / lanes}%`,
                    }}
                  >
                    <CalendarEntryChip
                      entry={item.entry}
                      fill
                      compact={
                        !item.entry.rollCall && item.endMinute - item.startMinute <= COMPACT_MINUTES
                      }
                      selected={selection.includes(item.entry.id)}
                      draggable={canManage && !item.entry.readOnly}
                      onOpen={onOpen}
                      dragProps={{
                        draggable: true,
                        onDragStart: () => setDragged(item.entry),
                        onDragEnd: () => {
                          setDragged(null)
                          setDropDay(null)
                        },
                      }}
                    />
                  </div>
                ))}
              </div>

              {isDrawnOn && range && (
                <div
                  className={CALENDAR_GRID_STYLES.painted}
                  style={{
                    top: `${topPercent(range.startMinute)}%`,
                    height: `${spanPercent(range.endMinute - range.startMinute)}%`,
                  }}
                >
                  <span className={CALENDAR_GRID_STYLES.paintedLabel}>
                    {minutesLabel(range.startMinute, range.endMinute)}
                  </span>
                </div>
              )}

              {isToday && showsNow && (
                <div
                  className={CALENDAR_GRID_STYLES.nowLine}
                  style={{ top: `${topPercent(nowMinute)}%` }}
                >
                  <span className={CALENDAR_GRID_STYLES.nowLabel}>{minuteLabel(nowMinute)}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}
