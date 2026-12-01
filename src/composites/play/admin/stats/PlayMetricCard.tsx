'use client'

import { useState } from 'react'

import { PlayBars, PlayLine } from '@/composites/play/admin/stats/PlayCharts'
import { PlayStatCard } from '@/composites/play/admin/stats/PlayStatCard'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import { PLAY_HEALTH } from '@/declarations/ui/variants'
import { formatNumber } from '@/utils/format/numbers'
import { DATE_LOCALE } from '@/declarations/ui/dates'

export interface PlayMetricCardProps {
  label: string
  icon: IconName
  tone: string
  unit: string
  // One value per day
  values: number[]
  // Day of each value
  dates: string[]
  kind: 'bars' | 'line'
  // Rest figure sum or mean
  rest: 'total' | 'average'
  restCaption: string
  className?: string
}

/**
 * Day of series on cards
 * @param {string} date - YYYY-MM-DD
 * @return {string} - Short French date
 */

export const shortDay = (date: string): string =>
  new Date(`${date}T12:00:00`).toLocaleDateString(DATE_LOCALE, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })

/**
 * Health card daily series
 * @param {PlayMetricCardProps} props - Series & look
 * @return {JSX.Element}
 */

export const PlayMetricCard = ({
  label,
  icon,
  tone,
  unit,
  values,
  dates,
  kind,
  rest,
  restCaption,
  className,
}: PlayMetricCardProps) => {
  const [active, setActive] = useState<number | null>(null)
  const sum = values.reduce((total, value) => total + value, 0)
  const figure = rest === 'total' ? sum : values.length > 0 ? Math.round(sum / values.length) : 0
  const shown = active === null ? figure : values[active]
  const Chart = kind === 'bars' ? PlayBars : PlayLine

  return (
    <PlayStatCard
      label={label}
      icon={icon}
      tone={tone}
      value={formatNumber(shown)}
      unit={unit}
      caption={active === null ? restCaption : shortDay(dates[active])}
      className={className}
    >
      <Chart
        values={values}
        active={active}
        onActive={setActive}
        labels={values.map((value, index) => `${shortDay(dates[index])} : ${value}`)}
      />
      <div className={PLAY_HEALTH.axis}>
        <span>{shortDay(dates[0])}</span>
        <span>{shortDay(dates[dates.length - 1])}</span>
      </div>
    </PlayStatCard>
  )
}
