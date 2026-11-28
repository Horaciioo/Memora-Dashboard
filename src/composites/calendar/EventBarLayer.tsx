'use client'

import type { ReactNode } from 'react'

import type { LanedRun } from '@/core/lib/calendar/periodLanes'
import type { PeriodRun } from '@/core/lib/calendar/periodRuns'
import { CALENDAR_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface EventBarLayerProps {
  placed: LanedRun[]
  columns: number
  renderBar: (run: PeriodRun) => ReactNode
  className?: string
}

/**
 * Events of several days as bars running across their columns
 * @param {LanedRun[]} placed - Runs of the row with their line
 * @param {number} columns - Columns of the row
 * @param {(run: PeriodRun) => ReactNode} renderBar - Draw one bar
 * @param {string} [className] - Placement of the layer
 * @return {JSX.Element | null}
 */

export const EventBarLayer = ({ placed, columns, renderBar, className }: EventBarLayerProps) => {
  if (placed.length === 0) return null

  return (
    <div
      className={cn(CALENDAR_STYLES.barLayer, className)}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {placed.map(({ run, lane }) => (
        <div
          key={`${run.entry.id}:${run.row}:${run.from}`}
          className={cn(
            CALENDAR_STYLES.barSeat,
            run.opens && CALENDAR_STYLES.barSeatOpens,
            run.closes && CALENDAR_STYLES.barSeatCloses
          )}
          style={{ gridColumn: `${run.from + 1} / ${run.to + 2}`, gridRow: lane + 1 }}
        >
          {renderBar(run)}
        </div>
      ))}
    </div>
  )
}
