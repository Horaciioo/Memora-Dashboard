'use client'

import Link from '@/components/elements/navigation/AppLink'
import { Fragment, useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/elements/actions/Button'
import { FloatingAdd } from '@/composites/search/assistant/FloatingAdd'
import { ASSISTANT_OFFERS } from '@/declarations/assistant/offers'
import { SelectMenu } from '@/components/elements/forms/selects/SelectMenu'
import { SearchFold } from '@/components/structures/data/SearchFold'
import { EventBarLayer } from '@/composites/calendar/EventBarLayer'
import { ConfirmDialog } from '@/components/structures/overlays/ConfirmDialog'
import { Dialog } from '@/components/structures/overlays/Dialog'
import { FormDrawer } from '@/components/structures/overlays/FormDrawer'
import { FORM_SUBJECTS } from '@/declarations/ui/subjects'
import { Section } from '@/components/structures/page/Section'
import { CalendarDetail } from '@/composites/calendar/CalendarDetail'
import { CalendarDaySheet } from '@/composites/calendar/mobile/CalendarDaySheet'
import { CalendarAgenda } from '@/composites/calendar/CalendarAgenda'
import { groupOpenSlots } from '@/core/lib/calendar/slotRanges'
import { PeriodFrameLayer } from '@/composites/calendar/PeriodFrameLayer'
import { laneDepth, seatRuns } from '@/core/lib/calendar/periodLanes'
import { periodRuns, type PeriodRun } from '@/core/lib/calendar/periodRuns'
import { railIcon } from '@/declarations/ui/railIcons'
import { ZoneTitleLayer } from '@/composites/calendar/ZoneTitleLayer'
import { chunkDays, zoneTitleSpots } from '@/core/lib/calendar/zoneTitles'
import { CalendarEntryChip } from '@/composites/calendar/CalendarEntryChip'
import { CalendarMobileBar } from '@/composites/calendar/mobile/CalendarMobileBar'
import { MobileDayDots } from '@/composites/calendar/mobile/MobileDayDots'
import { MobilePeriodBars } from '@/composites/calendar/mobile/MobilePeriodBars'
import { MeetingRequest } from '@/composites/calendar/MeetingRequest'
import type { CalendarSidebarProps } from '@/composites/calendar/CalendarSidebar'
import { CalendarTimeGrid } from '@/composites/calendar/CalendarTimeGrid'
import { useCalendar } from '@/core/hooks/data/work/useCalendar'
import { publishCalendarRail } from '@/core/hooks/interaction/calendar/useCalendarRail'
import { useIsMobileShell } from '@/core/hooks/interaction/layout/measure/useBreakpoint'
import { useSwipe } from '@/core/hooks/interaction/gestures/useSwipe'
import { useCalendarShortcuts } from '@/core/hooks/interaction/calendar/useCalendarShortcuts'
import { useDragAndDrop } from '@/core/hooks/interaction/gestures/useDragAndDrop'
import { useSlotDraft } from '@/core/hooks/interaction/state/recruitment/useSlotDraft'
import { useCalendarFiltersStore } from '@/core/store/calendarFilters'
import { isolateChoice } from '@/utils/calendarFilters'
import { useAuthContext } from '@/managers/infrastructure/Security/AuthManager'
import { CALENDAR_COPY, WEEKDAY_LABELS } from '@/declarations/calendar/copy'
import {
  CALENDAR_KIND_REGISTRY,
  CALENDAR_LAYER_REGISTRY,
  CALENDAR_SOURCE_REGISTRY,
  layerOfEntry,
} from '@/declarations/calendar/registries'
import { CALENDAR_SETTINGS } from '@/declarations/configurations/settings'
import { ACTION_COPY, PAGE_OPTIONS_COPY } from '@/declarations/ui/copy'
import { ICONS } from '@/declarations/ui/icons'
import { accentPaint, accentVars } from '@/declarations/ui/theme'
import { CALENDAR_MOBILE, CALENDAR_STYLES } from '@/declarations/ui/variants'
import type { CalendarEntry } from '@/types/calendar'
import type { FieldDefinition, FieldOption, FormValues } from '@/types/forms'
import { cn } from '@/utils/classnames'
import { GUIDE_BEACONS } from '@/declarations/academy/guides'
import { BEACON_ATTRIBUTE } from '@/declarations/ui/beacons'
import { CalendarKinds } from '@/utils/constants/workflow'
import type { CalendarLayerName } from '@/utils/constants/workflow'
import type { CalendarUnit } from '@/utils/format/calendar'
import {
  atMinute,
  coversDay,
  dayBounds,
  gridRange,
  lastDayKey,
  moveToDay,
  moveToSlot,
  periodLabel,
  shiftAnchor,
  slotEnd,
  toDayKey,
  toFieldValue,
  unitGrid,
  weekdayOf,
} from '@/utils/format/calendar'

export interface CalendarBoardProps {
  // Form opened on arrival, with these values
  startWith?: FormValues
  initialEntries: CalendarEntry[]
  // Creators in perimeter
  youtubers?: FieldOption[]
  fields: FieldDefinition[]
  anchor: string
  canManage: boolean
  sessionId?: string
  // Opens straight on this entry's detail
  focusEntryId?: string
  // Calendar left on alone
  onlyLayer?: CalendarLayerName
}

// A week slot identifier pairs its day with its padded hour
const SLOT_SEPARATOR = '|'

// Fields a whole selection can be rewritten with at once
const BULK_FIELD_NAMES = ['kind', 'templateId', 'accountId', 'visibility', 'youtuberId']

// Spans the grid can be read at
const UNITS: { value: CalendarUnit; label: string }[] = [
  { value: 'day', label: CALENDAR_COPY.day },
  { value: 'threeDays', label: CALENDAR_COPY.threeDays },
  { value: 'week', label: CALENDAR_COPY.week },
  { value: 'month', label: CALENDAR_COPY.month },
  { value: 'agenda', label: CALENDAR_COPY.agenda },
]

// Views in the order a phone lists them
const MOBILE_UNITS: { value: CalendarUnit; label: string }[] = [
  { value: 'agenda', label: CALENDAR_COPY.agenda },
  { value: 'day', label: CALENDAR_COPY.day },
  { value: 'threeDays', label: CALENDAR_COPY.threeDays },
  { value: 'week', label: CALENDAR_COPY.week },
  { value: 'month', label: CALENDAR_COPY.month },
]

// Buttons stepping the period
const STEPS = [
  { amount: -1, title: CALENDAR_COPY.previous, Icon: railIcon('back') },
  { amount: 1, title: CALENDAR_COPY.next, Icon: railIcon('forward') },
]

// Height of one bar line, matches the layer rows
const BAR_LANE_REM = 1.625

// Day add glyph
const DayAddIcon = ICONS.add

/**
 * Shared calendar
 * @param {CalendarEntry[]} initialEntries - Entries resolved server-side
 * @param {FieldOption[]} youtubers - Creators in perimeter
 * @param {FieldDefinition[]} fields - Declarations of the entry form
 * @param {string} anchor - ISO day the grid opens on
 * @param {boolean} canManage - Member may post and move entries
 * @param {string} [sessionId] - Bounds the board to one academy session
 * @param {string} [focusEntryId] - Entry the board opens straight onto
 * @param {CalendarLayerName} [onlyLayer] - Calendar left on alone when the board opens
 * @param {FormValues} [startWith] - Values the form opens with on arrival
 * @return {JSX.Element}
 */

export const CalendarBoard = ({
  initialEntries,
  youtubers = [],
  fields,
  anchor,
  canManage,
  sessionId,
  focusEntryId,
  onlyLayer,
  startWith,
}: CalendarBoardProps) => {
  const calendar = useCalendar(initialEntries, sessionId)
  const isMobile = useIsMobileShell()

  // A deep link lands with its detail already open
  const linked = focusEntryId
    ? (initialEntries.find((row) => row.id === focusEntryId) ?? null)
    : null

  // The span left on is remembered
  const [localUnit, setLocalUnit] = useState<CalendarUnit>('month')
  const [cursor, setCursor] = useState(anchor)
  const [search, setSearch] = useState('')
  // View the mini month was clicked from
  const [leftView, setLeftView] = useState<{ unit: CalendarUnit; cursor: string } | null>(null)
  const { can } = useAuthContext()
  const {
    hiddenLayers,
    hiddenCreators,
    hiddenKinds,
    toggleKind,
    toggleLayer,
    setHiddenLayers,
    toggleCreator,
    setHiddenCreators,
    setHiddenKinds,
    unit: storedUnit,
    setUnit: storeUnit,
  } = useCalendarFiltersStore()
  const unit = sessionId ? localUnit : storedUnit
  const setUnit = sessionId ? setLocalUnit : storeUnit

  // Stored choices are read once mounted
  useEffect(() => {
    void useCalendarFiltersStore.persist.rehydrate()
  }, [])

  // Home link solo, never stored
  const [soloLayer, setSoloLayer] = useState(onlyLayer ?? null)

  // Calendars this viewer may read at all
  const layers = useMemo(
    () =>
      CALENDAR_LAYER_REGISTRY.keys.filter((layer) => {
        const permission = CALENDAR_LAYER_REGISTRY.get(layer).permission

        return permission === null || can(permission)
      }),
    [can]
  )

  // Only switchable calendars hide
  const shownHidden = useMemo(
    () =>
      soloLayer
        ? layers.filter((layer) => layer !== soloLayer)
        : hiddenLayers.filter((layer) => layers.includes(layer)),
    [soloLayer, layers, hiddenLayers]
  )

  // First flip leaves the solo
  const flipLayer = (layer: CalendarLayerName) => {
    if (!soloLayer) return toggleLayer(layer)

    setHiddenLayers(shownHidden.filter((hidden) => hidden !== layer))
    setSoloLayer(null)
  }

  // One calendar alone, again for all
  const isolateLayer = (layer: CalendarLayerName) => {
    setHiddenLayers(isolateChoice(layers, shownHidden, layer))
    setSoloLayer(null)
  }
  const [dialog, setDialog] = useState<'form' | 'detail' | 'bulk' | null>(
    linked ? 'detail' : startWith ? 'form' : null
  )
  const [editing, setEditing] = useState<CalendarEntry | null>(null)
  const [draft, setDraft] = useState<FormValues | null>(startWith ?? null)
  const [opened, setOpened] = useState<CalendarEntry | null>(linked)
  const [selection, setSelection] = useState<string[]>([])
  // Day under the pointer, its zones show their titles
  const [hoverDay, setHoverDay] = useState<string | null>(null)
  const [pendingDeletion, setPendingDeletion] = useState<CalendarEntry[] | null>(null)

  const days = useMemo(() => unitGrid(cursor, unit), [cursor, unit])

  // Day of the phone month whose list is open
  const [pickedDay, setPickedDay] = useState<string | null>(null)

  // A day number opens that day on its own
  const openDay = (dayKey: string) => {
    setCursor(dayKey)
    setUnit('day')
  }

  // Same day twice gives back the view left
  const toggleDay = (dayKey: string) => {
    if (unit === 'day' && cursor === dayKey) {
      setCursor(leftView?.cursor ?? dayKey)
      setUnit(leftView?.unit ?? 'month')

      return
    }

    if (unit !== 'day') setLeftView({ unit, cursor })
    openDay(dayKey)
  }

  // A phone month lists the day in a sheet
  const pickDay = (dayKey: string) => (isMobile ? setPickedDay(dayKey) : openDay(dayKey))

  // A swipe steps the period
  const { handlers: swipe, axisStyle } = useSwipe({
    axis: 'x',
    enabled: isMobile,
    onSwipe: (direction) => setCursor(shiftAnchor(cursor, unit, direction === 'left' ? 1 : -1)),
  })

  const railProps: CalendarSidebarProps = {
    cursor,
    unit,
    onPick: toggleDay,
    onCursor: setCursor,
    search,
    onSearch: setSearch,
    layers,
    hiddenLayers: shownHidden,
    onToggleLayer: flipLayer,
    onIsolateLayer: isolateLayer,
    hiddenKinds,
    onToggleKind: toggleKind,
    onIsolateKind: (kind) =>
      setHiddenKinds(isolateChoice(CALENDAR_KIND_REGISTRY.keys, hiddenKinds, kind)),
    youtubers,
    hiddenCreators,
    onToggleCreator: toggleCreator,
    onIsolateCreator: (creatorId) => {
      const creatorIds = youtubers.map((creator) => creator.value)
      setHiddenCreators(isolateChoice(creatorIds, hiddenCreators, creatorId))
    },
  }

  // The sidebar carries the month and the switches from md up
  useEffect(() => {
    if (!sessionId) publishCalendarRail(railProps)
  })

  useEffect(() => () => publishCalendarRail(null), [])

  useCalendarShortcuts({
    onToday: () => setCursor(toDayKey(new Date())),
    onStep: (amount) => setCursor((current) => shiftAnchor(current, unit, amount)),
    onUnit: setUnit,
    onCreate: canManage ? () => openForm(null) : undefined,
  })

  const range = useMemo(() => gridRange(days), [days])

  // The server only ever sends the window on screen
  useEffect(() => {
    void calendar.load(range.from, range.to)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [range.from, range.to])

  // A switched off calendar or creator stays out of the grid
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()

    return calendar.entries.filter((entry) => {
      if (entry.id === focusEntryId) return true
      if (shownHidden.includes(layerOfEntry(entry))) return false
      if (hiddenKinds.includes(entry.kind)) return false
      if (entry.youtuberId && hiddenCreators.includes(entry.youtuberId)) return false

      return term.length === 0 || entry.title.toLowerCase().includes(term)
    })
  }, [calendar.entries, shownHidden, hiddenKinds, hiddenCreators, search, focusEntryId])

  // Open slots of the annual reviews are folded into stretches, hundreds of quarters stay light
  const visible = useMemo(() => groupOpenSlots(filtered), [filtered])

  // The open detail stays in step with roster updates
  const openedEntry = opened
    ? (calendar.entries.find((row) => row.id === opened.id) ?? opened)
    : null

  // Every entry lands in each of the days it runs across
  const byDay = useMemo(() => {
    const buckets = new Map<string, CalendarEntry[]>()

    for (const day of days) {
      buckets.set(
        day.key,
        visible.filter((entry) => coversDay(entry.startsAt, entry.endsAt, day.key))
      )
    }

    return buckets
  }, [days, visible])

  // Opens and closes on the same day
  const isSingleDay = (entry: CalendarEntry) =>
    toDayKey(entry.startsAt) === lastDayKey(entry.startsAt, entry.endsAt)

  // Started earlier, shown on the first day
  const cardDayOf = (entry: CalendarEntry) => {
    const opening = toDayKey(entry.startsAt)
    const firstDay = days[0]?.key ?? opening

    return opening < firstDay ? firstDay : opening
  }
  const entriesOf = (dayKey: string, kind: string) =>
    (byDay.get(dayKey) ?? []).filter(
      (entry) =>
        entry.kind === kind &&
        // A card belongs to the day it opens on
        (kind !== CalendarKinds.Event || entry.allDay || cardDayOf(entry) === dayKey)
    )

  // Each zone names itself once, across the widest run of days it fills
  const dayRows = unit === 'month' ? chunkDays(days) : [days]
  const titleSpots = zoneTitleSpots(
    dayRows.map((row) => row.map((day) => day.key)),
    (dayKey) => entriesOf(dayKey, CalendarKinds.Zone)
  )

  // Periods of several days are framed around what they hold
  const periodsOn = (dayKey: string) =>
    entriesOf(dayKey, CalendarKinds.Period).filter((entry) => !isSingleDay(entry))
  const runs = periodRuns(
    dayRows.map((row) => row.map((day) => day.key)),
    periodsOn,
    (entry) => toDayKey(entry.startsAt),
    (entry) => lastDayKey(entry.startsAt, entry.endsAt)
  )

  // Events of several days run as one bar, hours keep their own seat in timed views
  const stretchedOn = (dayKey: string) =>
    (byDay.get(dayKey) ?? []).filter(
      (entry) =>
        entry.kind === CalendarKinds.Event &&
        !isSingleDay(entry) &&
        (unit === 'month' || entry.allDay)
    )
  const stretchedRuns = periodRuns(
    dayRows.map((row) => row.map((day) => day.key)),
    stretchedOn,
    (entry) => toDayKey(entry.startsAt),
    (entry) => lastDayKey(entry.startsAt, entry.endsAt)
  )
  const eventBars = dayRows.map(
    (_, row) => seatRuns(stretchedRuns.filter((run) => run.row === row)).placed
  )

  const hoveredZones = hoverDay
    ? entriesOf(hoverDay, CalendarKinds.Zone).map((zone) => zone.id)
    : []

  // A new entry lands in view, on its own day when the month cell is full
  const revealCreated = (entry: CalendarEntry) => {
    const dayKey = toDayKey(entry.startsAt)
    setCursor(dayKey)
    if (
      unit === 'month' &&
      entriesOf(dayKey, CalendarKinds.Event).length >= CALENDAR_SETTINGS.maxEntriesPerDay
    ) {
      setUnit('day')
    }
  }

  // A desktop leaves the stretched ones to the bar layer
  const cardEvents = (dayKey: string) =>
    entriesOf(dayKey, CalendarKinds.Event).filter((entry) => isMobile || isSingleDay(entry))
  const allDayCards = (dayKey: string) => cardEvents(dayKey).filter((entry) => entry.allDay)

  const { over, itemProps, containerProps } = useDragAndDrop((item, container) => {
    const entry = calendar.entries.find((row) => row.id === item.id)
    if (!entry || entry.readOnly) return

    const [dayKey, hour] = container.split(SLOT_SEPARATOR)

    void calendar.move(
      entry.id,
      hour === undefined ? moveToDay(entry.startsAt, dayKey) : moveToSlot(dayKey, Number(hour))
    )
  })

  const openForm = (entry: CalendarEntry | null, prefill?: FormValues) => {
    calendar.clearIssues()
    setEditing(entry)
    setDraft(entry ? null : (prefill ?? null))
    setDialog('form')
  }

  // A day picked opens the form on its morning
  const openFormOn = (dayKey: string) =>
    openForm(null, {
      startsAt: toFieldValue(
        dayBounds(dayKey, CALENDAR_SETTINGS.dayStartHour, CALENDAR_SETTINGS.dayEndHour).startsAt
      ),
    })

  const openEntry = (entry: CalendarEntry, additive: boolean) => {
    // A modifier key gathers a selection
    if (additive && !entry.readOnly && canManage) {
      setSelection((current) =>
        current.includes(entry.id)
          ? current.filter((id) => id !== entry.id)
          : [...current, entry.id]
      )
      return
    }

    setOpened(entry)
    setDialog('detail')
  }

  // The frame lying on top of a day
  const periodAt = (dayKey: string) => periodsOn(dayKey).at(-1)

  const { covers, slotProps } = useSlotDraft((from, to) => {
    const [fromDay, fromHour] = from.split(SLOT_SEPARATOR)
    const [toDay, toHour] = to.split(SLOT_SEPARATOR)

    // A plain press inside a period opens it, a slide still draws
    const period = from === to && fromHour === undefined ? periodAt(from) : undefined
    if (period) return openEntry(period, false)

    // A slide across hours makes an event
    const bounds =
      fromHour === undefined
        ? {
            startsAt: dayBounds(
              fromDay,
              CALENDAR_SETTINGS.dayStartHour,
              CALENDAR_SETTINGS.dayEndHour
            ).startsAt,
            endsAt: dayBounds(toDay, CALENDAR_SETTINGS.dayStartHour, CALENDAR_SETTINGS.dayEndHour)
              .endsAt,
            kind: fromDay === toDay ? CalendarKinds.Event : CalendarKinds.Period,
          }
        : {
            startsAt: moveToSlot(fromDay, Number(fromHour)),
            endsAt: slotEnd(fromDay, Number(toHour)),
            kind: CalendarKinds.Event,
          }

    openForm(null, {
      kind: bounds.kind,
      allDay: fromHour === undefined,
      startsAt: toFieldValue(bounds.startsAt),
      endsAt: toFieldValue(bounds.endsAt),
    })
  }, canManage && !isMobile)

  // A stretch of open slots stands for each of its slots
  const selected = useMemo(() => {
    const picked = visible.filter((entry) => selection.includes(entry.id))
    const ids = new Set(
      picked.flatMap((entry) =>
        entry.slot === 'range' ? (entry.values.rangeIds as string[]) : [entry.id]
      )
    )

    return calendar.entries.filter((entry) => ids.has(entry.id))
  }, [calendar.entries, selection, visible])

  const bulkFields = useMemo(
    () => fields.filter((field) => BULK_FIELD_NAMES.includes(field.name)),
    [fields]
  )

  // Both timed views share their markup
  const isTimed = unit === 'day' || unit === 'threeDays' || unit === 'week'
  const columns = {
    day: CALENDAR_STYLES.columnsDay,
    threeDays: CALENDAR_STYLES.columnsThreeDays,
    week: CALENDAR_STYLES.columnsWeek,
  }[unit as 'day' | 'threeDays' | 'week']

  /**
   * Draw the zones running under one day
   * @param {string} dayKey - ISO day
   * @return {JSX.Element | null}
   */

  const renderZones = (dayKey: string) => {
    const zones = entriesOf(dayKey, CalendarKinds.Zone)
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
   * Draw the label of every zone opening on one day
   * @param {string} dayKey - ISO day
   * @return {JSX.Element[]}
   */

  const renderZoneLabels = (dayKey: string) =>
    entriesOf(dayKey, CalendarKinds.Zone)
      .filter((zone) => toDayKey(zone.startsAt) === dayKey)
      .map((zone) => (
        <button
          key={zone.id}
          type="button"
          onClick={(event) => openEntry(zone, event.shiftKey || event.metaKey || event.ctrlKey)}
          style={accentVars(zone.accent, 'neutral')}
          className={cn(CALENDAR_STYLES.zoneLabel, accentPaint(zone.accent, 'neutral').text)}
        >
          {zone.title}
        </button>
      ))

  /**
   * Draw the bands running across one day
   * @param {string} dayKey - ISO day
   * @return {JSX.Element[]}
   */

  const renderBands = (dayKey: string) =>
    entriesOf(dayKey, CalendarKinds.Period).map((entry) => {
      // A single day reads as a bullet line
      if (isSingleDay(entry)) return unit === 'month' ? null : renderCard(entry, dayKey, true)

      // The frame draws it from a desktop up, a phone writes it as a bar under the day numbers
      if (unit === 'month') return null

      return (
        <div key={entry.id} className="md:hidden">
          <CalendarEntryChip
            entry={entry}
            band
            opensBand={toDayKey(entry.startsAt) === dayKey}
            closesBand={lastDayKey(entry.startsAt, entry.endsAt) === dayKey}
            titled={weekdayOf(dayKey) === 0}
            selected={selection.includes(entry.id)}
            draggable={canManage && !entry.readOnly}
            onOpen={openEntry}
            dragProps={itemProps({ id: entry.id, from: dayKey })}
          />
        </div>
      )
    })

  /**
   * Draw one card of the grid
   * @param {CalendarEntry} entry - Entry to draw
   * @param {string} container - Drop container it is dragged from
   * @return {JSX.Element}
   */

  const renderCard = (entry: CalendarEntry, container: string, line?: boolean) => (
    <CalendarEntryChip
      key={`${container}:${entry.id}`}
      entry={entry}
      line={line}
      selected={selection.includes(entry.id)}
      draggable={canManage && !entry.readOnly}
      onOpen={openEntry}
      dragProps={itemProps({ id: entry.id, from: container })}
    />
  )

  /**
   * Draw one bar of an event of several days
   * @param {PeriodRun} run - Stretch on its row
   * @return {JSX.Element}
   */

  const renderStretch = (run: PeriodRun) => {
    const from = dayRows[run.row][run.from].key

    return (
      <CalendarEntryChip
        entry={run.entry}
        line
        stretch={{ opens: run.opens, closes: run.closes, titled: run.labelled }}
        selected={selection.includes(run.entry.id)}
        draggable={canManage && !run.entry.readOnly}
        onOpen={openEntry}
        dragProps={itemProps({ id: run.entry.id, from })}
      />
    )
  }

  // Menu values back to a known view
  const pickUnit = (value: string) => {
    const next = UNITS.find((entry) => entry.value === value)
    if (next) setUnit(next.value)
  }

  return (
    <>
      <Section description={CALENDAR_COPY.moveHint} bare>
        <div className="flex flex-col gap-6">
          <div
            className={cn(
              'flex min-w-0 flex-col gap-4',
              !sessionId && unit === 'month' && CALENDAR_STYLES.fillMonth,
              !sessionId && isTimed && CALENDAR_STYLES.fillTimed
            )}
          >
            <CalendarMobileBar
              title={periodLabel(cursor, unit)}
              unit={unit}
              units={MOBILE_UNITS}
              onUnit={setUnit}
              railProps={sessionId ? undefined : railProps}
            />

            <div className={CALENDAR_STYLES.toolbar}>
              <div className={CALENDAR_STYLES.toolbarMain}>
                <Button variant="pill" onClick={() => setCursor(toDayKey(new Date()))}>
                  {CALENDAR_COPY.today}
                </Button>
                {STEPS.map(({ amount, title, Icon }) => (
                  <button
                    key={amount}
                    type="button"
                    title={title}
                    aria-label={title}
                    className={CALENDAR_STYLES.step}
                    onClick={() => setCursor(shiftAnchor(cursor, unit, amount))}
                  >
                    <Icon className={CALENDAR_STYLES.stepIcon} aria-hidden="true" />
                  </button>
                ))}
                <span className={CALENDAR_STYLES.period}>{periodLabel(cursor, unit)}</span>
              </div>
              <div className={CALENDAR_STYLES.toolbarTools}>
                <SearchFold label={CALENDAR_COPY.search} value={search} onChange={setSearch} />
                {!canManage && <MeetingRequest />}
                <SelectMenu
                  options={UNITS}
                  value={unit}
                  onChange={pickUnit}
                  label={PAGE_OPTIONS_COPY.view}
                  className={CALENDAR_STYLES.viewPicker}
                />
              </div>
            </div>

            {selected.length > 0 && (
              <div className={CALENDAR_STYLES.selectionBar}>
                <span>
                  {selected.length > 1 ? CALENDAR_COPY.selectedPlural : CALENDAR_COPY.selected}
                </span>
                <Button className="ml-auto" onClick={() => setSelection([])}>
                  {CALENDAR_COPY.clearSelection}
                </Button>
                <Button
                  onClick={() => {
                    calendar.clearIssues()
                    setDialog('bulk')
                  }}
                >
                  {CALENDAR_COPY.editSelection}
                </Button>
                <Button variant="danger" onClick={() => setPendingDeletion(selected)}>
                  {CALENDAR_COPY.deleteSelection}
                </Button>
              </div>
            )}

            {unit === 'agenda' ? (
              <CalendarAgenda
                days={days}
                entries={visible}
                selection={selection}
                onOpen={openEntry}
              />
            ) : (
              <div className={CALENDAR_STYLES.frame} style={axisStyle} {...swipe}>
                <div
                  className={cn(
                    CALENDAR_STYLES.weekdays,
                    isTimed
                      ? cn(CALENDAR_STYLES.weekdaysTimed, columns)
                      : CALENDAR_STYLES.weekdaysMonth
                  )}
                >
                  {isTimed ? (
                    <>
                      <span className={CALENDAR_STYLES.weekday} />
                      {days.map((day) => (
                        <span
                          key={day.key}
                          className={cn(CALENDAR_STYLES.weekday, CALENDAR_STYLES.weekdayHead)}
                        >
                          <span>{WEEKDAY_LABELS[weekdayOf(day.key)]}</span>
                          <button
                            type="button"
                            onClick={() => openDay(day.key)}
                            className={cn(
                              CALENDAR_STYLES.dayNumber,
                              CALENDAR_STYLES.dayNumberButton,
                              day.isToday && CALENDAR_STYLES.dayNumberToday
                            )}
                          >
                            {day.dayOfMonth}
                          </button>
                        </span>
                      ))}
                    </>
                  ) : (
                    WEEKDAY_LABELS.map((label) => (
                      <span key={label} className={CALENDAR_STYLES.weekday}>
                        <span className="md:hidden">{label.charAt(0)}</span>
                        <span className="hidden md:inline">{label}</span>
                      </span>
                    ))
                  )}
                </div>

                {isTimed ? (
                  <>
                    <div className={cn(CALENDAR_STYLES.allDay, columns)}>
                      <span className={CALENDAR_STYLES.allDayLabel}>{CALENDAR_COPY.allDayRow}</span>
                      {days.map((day, column) => (
                        <div
                          key={day.key}
                          className={CALENDAR_STYLES.allDayCell}
                          onMouseEnter={() => setHoverDay(day.key)}
                          onMouseLeave={() => setHoverDay(null)}
                        >
                          {laneDepth(eventBars[0] ?? [], column) > 0 && (
                            <span
                              aria-hidden="true"
                              className={CALENDAR_STYLES.barSpacer}
                              style={{
                                height: `${laneDepth(eventBars[0] ?? [], column) * BAR_LANE_REM}rem`,
                              }}
                            />
                          )}
                          {renderZoneLabels(day.key)}
                          {renderBands(day.key)}
                          {allDayCards(day.key).map((entry) => renderCard(entry, day.key, true))}
                        </div>
                      ))}
                      <EventBarLayer
                        placed={eventBars[0] ?? []}
                        columns={days.length}
                        renderBar={renderStretch}
                        className={CALENDAR_STYLES.barLayerAllDay}
                      />
                    </div>

                    <div className={CALENDAR_STYLES.scroller} data-grid-scroller>
                      <CalendarTimeGrid
                        days={days}
                        entries={visible.filter(
                          (entry) => entry.kind === CalendarKinds.Event && !entry.allDay
                        )}
                        columns={columns}
                        canManage={canManage}
                        selection={selection}
                        onDraw={(drawn) =>
                          openForm(null, {
                            kind: CalendarKinds.Event,
                            allDay: false,
                            startsAt: toFieldValue(atMinute(drawn.fromDay, drawn.startMinute)),
                            endsAt: toFieldValue(atMinute(drawn.toDay, drawn.endMinute)),
                          })
                        }
                        onSelectMany={setSelection}
                        onMove={(entry, dayKey, startMinute) =>
                          void calendar.move(entry.id, atMinute(dayKey, startMinute))
                        }
                        onOpen={openEntry}
                        onHoverDay={setHoverDay}
                        zoneTitles={
                          <>
                            <ZoneTitleLayer
                              spots={titleSpots}
                              bands={days.map((day) => renderZones(day.key))}
                              shownIds={hoveredZones}
                              columns={days.length}
                              className="inset-y-0 right-0 left-11 md:left-16"
                            />
                            <PeriodFrameLayer
                              runs={runs}
                              columns={days.length}
                              onOpen={(entry) => openEntry(entry, false)}
                              className="inset-y-0 right-0 left-11 md:left-16"
                            />
                          </>
                        }
                      />
                    </div>
                  </>
                ) : (
                  <div className={CALENDAR_STYLES.month} onMouseLeave={() => setHoverDay(null)}>
                    {dayRows.map((week, weekIndex) => {
                      const weekRuns = runs.filter((run) => run.row === weekIndex)
                      // A phone writes the periods as bars under the day numbers
                      const seated = seatRuns(weekRuns)
                      const bars = eventBars[weekIndex] ?? []
                      // Bars need every number of the week at one height
                      const hasRoom = week.some((day) => periodsOn(day.key).length > 0)

                      return (
                        <div key={week[0]?.key} className={CALENDAR_STYLES.monthWeek}>
                          <div className="hidden md:contents">
                            <ZoneTitleLayer
                              spots={titleSpots.filter((spot) => spot.row === weekIndex)}
                              bands={week.map((day) => renderZones(day.key))}
                              shownIds={hoveredZones}
                              columns={week.length}
                              cap="5rem"
                              className="inset-0"
                            />
                            <PeriodFrameLayer
                              runs={weekRuns}
                              columns={week.length}
                              onOpen={(entry) => openEntry(entry, false)}
                              className="inset-0"
                            />
                          </div>
                          <MobilePeriodBars
                            placed={seated.placed}
                            columns={week.length}
                            onOpen={(entry) => openEntry(entry, false)}
                          />
                          <EventBarLayer
                            placed={bars}
                            columns={week.length}
                            renderBar={renderStretch}
                            className={
                              hasRoom ? CALENDAR_STYLES.barLayerRoom : CALENDAR_STYLES.barLayerMonth
                            }
                          />
                          {week.map((day, column) => {
                            const depth = laneDepth(bars, column)
                            // Lines of the day
                            const cards = [
                              ...entriesOf(day.key, CalendarKinds.Period).filter(isSingleDay),
                              ...cardEvents(day.key),
                            ].sort((left, right) => left.startsAt.localeCompare(right.startsAt))
                            const shown = cards.slice(
                              0,
                              isMobile
                                ? CALENDAR_SETTINGS.maxEntriesPerDayMobile
                                : Math.max(CALENDAR_SETTINGS.maxEntriesPerDay - depth, 0)
                            )
                            const hiddenCount = cards.length - shown.length

                            return (
                              <div
                                key={day.key}
                                className={cn(
                                  CALENDAR_STYLES.day,
                                  !day.isCurrentMonth && CALENDAR_STYLES.dayOutside,
                                  covers(day.key) && CALENDAR_STYLES.dayDrafted,
                                  (bars.length > 0 ? hasRoom : periodsOn(day.key).length > 0) &&
                                    CALENDAR_STYLES.periodRoom,
                                  !isMobile && periodAt(day.key) && CALENDAR_STYLES.dayInPeriod,
                                  over === day.key && 'is-drop-target'
                                )}
                                {...(canManage ? containerProps(day.key) : {})}
                                {...slotProps(day.key)}
                                onMouseEnter={() => setHoverDay(day.key)}
                                onClick={(event) => {
                                  // A tap on a chip or label already acts
                                  if ((event.target as HTMLElement).closest('button, a')) return
                                  if (isMobile) return pickDay(day.key)

                                  // Drafting already opens it for who manages
                                  const period = canManage ? undefined : periodAt(day.key)
                                  if (period) openEntry(period, false)
                                }}
                              >
                                <button
                                  type="button"
                                  onClick={() => pickDay(day.key)}
                                  className={cn(
                                    CALENDAR_STYLES.dayNumber,
                                    CALENDAR_STYLES.dayNumberButton,
                                    !day.isCurrentMonth && CALENDAR_STYLES.dayNumberOutside,
                                    day.isToday && CALENDAR_STYLES.dayNumberToday
                                  )}
                                >
                                  {day.dayOfMonth}
                                </button>
                                <span
                                  aria-hidden="true"
                                  className={CALENDAR_MOBILE.laneSpacer}
                                  style={{ height: `${seated.lanes * 1.375}rem` }}
                                />
                                {depth > 0 && (
                                  <span
                                    aria-hidden="true"
                                    className={CALENDAR_STYLES.barSpacer}
                                    style={{ height: `${depth * BAR_LANE_REM}rem` }}
                                  />
                                )}
                                {canManage && !isMobile && (
                                  <button
                                    type="button"
                                    aria-label={CALENDAR_COPY.add}
                                    className={CALENDAR_STYLES.dayAdd}
                                    onClick={() => openFormOn(day.key)}
                                  >
                                    <DayAddIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                )}
                                {renderZoneLabels(day.key)}
                                {renderBands(day.key)}
                                {isMobile ? (
                                  <MobileDayDots entries={shown} />
                                ) : (
                                  shown.map((entry) => renderCard(entry, day.key, true))
                                )}
                                {hiddenCount > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => pickDay(day.key)}
                                    className={CALENDAR_STYLES.overflow}
                                  >
                                    <span className="md:hidden">{`+${hiddenCount}`}</span>
                                    <span className="hidden md:inline">
                                      {`+${hiddenCount}`}
                                      <span className="hidden sm:inline">
                                        {' '}
                                        {CALENDAR_COPY.more}
                                      </span>
                                    </span>
                                  </button>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </Section>

      <CalendarDaySheet
        dayKey={pickedDay}
        entries={visible}
        selection={selection}
        canManage={canManage}
        onOpen={(entry, additive) => {
          setPickedDay(null)
          openEntry(entry, additive)
        }}
        onCreate={(dayKey) => {
          setPickedDay(null)
          openFormOn(dayKey)
        }}
        onClose={() => setPickedDay(null)}
      />

      {canManage && (
        <FloatingAdd
          {...{ [BEACON_ATTRIBUTE]: GUIDE_BEACONS.calendarAdd }}
          offer={ASSISTANT_OFFERS.event}
          onClick={() => openForm(null)}
        />
      )}

      <FormDrawer
        subject={FORM_SUBJECTS.event}
        open={dialog === 'form'}
        title={editing ? CALENDAR_COPY.edit : CALENDAR_COPY.add}
        fields={fields}
        initialValues={editing?.values ?? draft ?? undefined}
        issues={calendar.issues}
        isSaving={calendar.isSaving}
        onSubmit={async (values) => {
          if (editing) return calendar.update(editing.id, values)

          const created = await calendar.create(values)
          if (created) revealCreated(created)

          return created !== null
        }}
        onClose={() => setDialog(null)}
      />

      <FormDrawer
        subject={FORM_SUBJECTS.selection}
        open={dialog === 'bulk'}
        title={CALENDAR_COPY.editSelection}
        fields={bulkFields}
        issues={calendar.issues}
        isSaving={calendar.isSaving}
        onSubmit={async (values) => {
          // An untouched field must leave the whole selection alone
          const filled = Object.fromEntries(
            Object.entries(values).filter(([, value]) => value !== null && value !== '')
          )
          if (Object.keys(filled).length === 0) return true

          const done = await calendar.updateMany(
            selected.map((entry) => entry.id),
            filled
          )
          if (done) setSelection([])

          return done
        }}
        onClose={() => setDialog(null)}
      />

      <Dialog
        open={dialog === 'detail' && opened !== null}
        title={openedEntry ? [openedEntry.emoji, openedEntry.title].filter(Boolean).join(' ') : ''}
        description={opened ? CALENDAR_SOURCE_REGISTRY.get(opened.source).summary : undefined}
        size={
          opened?.slot === 'range'
            ? 'xl'
            : opened?.slot
              ? 'sm'
              : opened?.rollCall || opened?.kind === CalendarKinds.Period
                ? 'xl'
                : 'md'
        }
        onClose={() => setDialog(null)}
        footer={
          opened && (opened.href || (!opened.readOnly && canManage)) ? (
            <>
              {opened.href && (
                <Link href={opened.href}>
                  <Button>{ACTION_COPY.open}</Button>
                </Link>
              )}
              {!opened.readOnly && canManage && (
                <>
                  <Button
                    variant="danger"
                    onClick={() => {
                      setPendingDeletion([opened])
                      setDialog(null)
                    }}
                  >
                    {ACTION_COPY.delete}
                  </Button>
                  <Button
                    variant="primary"
                    className="text-white!"
                    onClick={() => openForm(opened)}
                  >
                    {ACTION_COPY.edit}
                  </Button>
                </>
              )}
            </>
          ) : undefined
        }
      >
        {opened && (
          <CalendarDetail
            entry={opened}
            live={openedEntry ?? opened}
            pending={calendar.isSaving}
            onRespond={(status, hours) => void calendar.respond(opened.id, status, hours)}
            onMove={(accountId, status) => void calendar.moveAttendee(opened.id, accountId, status)}
            onRemind={() => void calendar.remind(opened.id)}
            onTakeSlot={!canManage ? () => void calendar.takeSlot(opened.id) : undefined}
            slotRange={calendar.entries.filter((slot) =>
              ((opened.values.rangeIds as string[] | undefined) ?? []).includes(slot.id)
            )}
            onPickSlot={(slot) => openEntry(slot, false)}
            sessionId={sessionId}
            onOpenEvent={(event) => openEntry(event, false)}
            slotAdmin={
              canManage
                ? {
                    openSlots: calendar.entries.filter(
                      (slot) =>
                        slot.slot === 'open' &&
                        slot.id !== opened.id &&
                        slot.values.projectId === opened.values.projectId
                    ),
                    onPlace: (accountId) => void calendar.placeSlot(opened.id, accountId),
                    onCancel: (moveTo) => void calendar.cancelSlot(opened.id, moveTo),
                    onClearOpen: () => void calendar.clearOpenSlots(opened.id),
                  }
                : undefined
            }
          />
        )}
      </Dialog>

      <ConfirmDialog
        open={pendingDeletion !== null}
        title={
          (pendingDeletion?.length ?? 0) > 1
            ? CALENDAR_COPY.deleteManyTitle
            : CALENDAR_COPY.deleteTitle
        }
        description={
          (pendingDeletion?.length ?? 0) > 1
            ? CALENDAR_COPY.deleteManyDescription
            : CALENDAR_COPY.deleteDescription
        }
        pending={calendar.isSaving}
        onCancel={() => setPendingDeletion(null)}
        onConfirm={async () => {
          const ids = (pendingDeletion ?? []).map((entry) => entry.id)
          if (ids.length === 1) await calendar.remove(ids[0])
          else await calendar.removeMany(ids)

          setSelection([])
          setPendingDeletion(null)
        }}
      />
    </>
  )
}
