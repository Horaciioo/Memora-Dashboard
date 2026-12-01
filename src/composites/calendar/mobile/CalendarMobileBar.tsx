'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import { CalendarSidebar, type CalendarSidebarProps } from '@/composites/calendar/CalendarSidebar'
import { CalendarSteps } from '@/composites/calendar/CalendarSteps'
import { CALENDAR_COPY } from '@/declarations/calendar/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { CALENDAR_MOBILE, FILTER_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'
import type { CalendarUnit } from '@/utils/format/domains/calendar'

export interface CalendarMobileBarProps {
  title: string
  unit: CalendarUnit
  // Views in the order the list shows them
  units: { value: CalendarUnit; label: string }[]
  onUnit: (unit: CalendarUnit) => void
  onStep: (amount: number) => void
  // Filters sheet, absent on a calendar bound to a session
  railProps?: CalendarSidebarProps
  // Control only some members get, laid before the tools
  extra?: ReactNode
}

/**
 * Header of the calendar on a phone: arrows, period, views and filters
 * @param {CalendarMobileBarProps} props - Header state
 * @return {JSX.Element}
 */

export const CalendarMobileBar = ({
  title,
  unit,
  units,
  onUnit,
  onStep,
  railProps,
  extra,
}: CalendarMobileBarProps) => {
  const [isOpen, setOpen] = useState(false)
  const ViewIcon = ICONS.calendarView

  return (
    <div className={CALENDAR_MOBILE.bar}>
      <div className={CALENDAR_MOBILE.row}>
        <div className={CALENDAR_MOBILE.steps}>
          <CalendarSteps onStep={onStep} />
        </div>
        <span className={CALENDAR_MOBILE.title}>{title}</span>

        {extra}
        <div className="relative shrink-0">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={isOpen}
            aria-label={CALENDAR_COPY.viewsTitle}
            onClick={() => setOpen((open) => !open)}
            className={FILTER_STYLES.iconButton}
          >
            <ViewIcon className={FILTER_STYLES.glyph} aria-hidden="true" />
          </button>

          {isOpen && (
            <>
              <button
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                className={CALENDAR_MOBILE.scrim}
                onClick={() => setOpen(false)}
              />
              <div role="menu" className={CALENDAR_MOBILE.views}>
                {units.map((entry) => (
                  <button
                    key={entry.value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={entry.value === unit}
                    onClick={() => {
                      onUnit(entry.value)
                      setOpen(false)
                    }}
                    className={cn(
                      CALENDAR_MOBILE.view,
                      entry.value === unit && CALENDAR_MOBILE.viewActive
                    )}
                  >
                    {entry.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        {railProps && <CalendarSidebar {...railProps} />}
      </div>
    </div>
  )
}
