'use client'

import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { usePagePath } from '@/core/hooks/interaction/layout/usePagePath'
import { useRoutedTab } from '@/core/hooks/interaction/layout/useRoutedTab'
import { useTabSlide } from '@/core/hooks/interaction/layout/useTabSlide'
import { FileHistory } from '@/components/structures/page/file/FileHistory'
import { Tabs, type TabItem } from '@/components/elements/navigation/Tabs'
import { HISTORY_TAB, type TabSlug, type TabSurface } from '@/declarations/navigation/tabRoutes'
import { useTabMemory } from '@/managers/front-end'

/**
 * One tab of a file surface
 * @typedef {Object} FileTab
 * @property {string} value - Tab identifier
 * @property {string} label - Display label
 * @property {IconName} [icon] - Glyph key
 * @property {boolean} [visible] - Kept out of strip when false
 * @property {() => ReactNode} render - Renders panel once opened
 */

export interface FileTab<V extends string = string> extends TabItem {
  value: V
  visible?: boolean
  render: () => ReactNode
}

export interface FileTabsProps<S extends TabSurface> {
  label: string
  // Tabs own an address
  surface?: S
  tabs: FileTab<TabSurface extends S ? string : TabSlug<S>>[]
  initial?: string
  // Parent drives the open tab
  value?: string
  onChange?: (value: string) => void
  // Strip centred over its panel
  centered?: boolean
}

/**
 * Tab strip paired with its panel
 * @param {string} label - Accessible name of the strip
 * @param {FileTab[]} tabs - Tabs in display order
 * @param {TabSurface} [surface] - Page whose address follows
 * @param {string} [initial] - Tab opened first
 * @param {string} [value] - Open tab
 * @param {(value: string) => void} [onChange] - Called when the open tab changes
 * @param {boolean} [centered] - Centres the strip
 * @return {JSX.Element}
 */

export const FileTabs = <S extends TabSurface = TabSurface>({
  label,
  surface,
  tabs,
  initial,
  value,
  onChange,
  centered,
}: FileTabsProps<S>) => {
  const allowed = tabs.filter((entry) => entry.visible !== false)
  // History leaves the strip
  const history = allowed.find((entry) => entry.value === HISTORY_TAB)
  const visible = allowed.filter((entry) => entry !== history)
  const [isHistoryAsked, setHistoryAsked] = useState(false)
  const { remembered, remember } = useTabMemory(usePagePath(), label)
  const { tab, setTab, isRouted, isAddressed } = useRoutedTab(
    // Parent already drives address
    surface,
    // Reopening returns to last tab
    remembered ?? initial ?? visible[0]?.value
  )

  // Lost permission falls back
  const open = value ?? tab
  const current = visible.find((entry) => entry.value === open) ?? visible[0]
  const slide = useTabSlide(current ? visible.indexOf(current) : 0)
  const select = onChange ?? setTab
  // Old links open history
  const isHistoryAddressed = history !== undefined && open === HISTORY_TAB
  // Bare address means first tab
  const isStale =
    isRouted &&
    value === undefined &&
    !isHistoryAddressed &&
    current !== undefined &&
    (current.value !== tab || (!isAddressed && current !== visible[0]))

  // The trail names the open tab
  useEffect(() => {
    if (current) remember({ value: current.value, label: current.label })
  }, [current, remember])

  // Address matches shown tab
  useEffect(() => {
    if (isStale) setTab(current.value)
  }, [isStale, current, setTab])

  const closeHistory = () => {
    setHistoryAsked(false)
    if (isHistoryAddressed && current) select(current.value)
  }

  return (
    <>
      <Tabs
        items={visible.map(({ value, label: tabLabel, icon, danger }) => ({
          value,
          label: tabLabel,
          icon,
          danger,
        }))}
        value={current?.value ?? ''}
        onChange={select}
        label={label}
        centered={centered}
        inBanner
      />
      <div key={current?.value} className={slide}>
        {current?.render()}
      </div>
      {history && (
        <FileHistory
          label={history.label}
          open={isHistoryAsked || isHistoryAddressed}
          onOpen={() => setHistoryAsked(true)}
          onClose={closeHistory}
        >
          {history.render()}
        </FileHistory>
      )}
    </>
  )
}
