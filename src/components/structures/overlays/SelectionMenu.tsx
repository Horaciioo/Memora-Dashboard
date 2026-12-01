'use client'

import { useLayoutEffect, useRef, useState } from 'react'

import { GlidingHighlight } from '@/components/elements/navigation/GlidingHighlight'
import { FloatingLayer } from '@/components/structures/overlays/FloatingLayer'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { NESTED_BOX } from '@/declarations/ui/blocks'
import { SELECTION_MENU_STYLES } from '@/declarations/ui/variants'
import { SELECTION_COPY } from '@/declarations/work/copy'
import type { MenuItem } from '@/managers/front-end'
import { cn } from '@/utils/classnames'

export interface SelectionMenuProps {
  items: MenuItem[]
  count: number
}

// Gap to the selection
const ANCHOR_GAP = 12
const EDGE_MARGIN = 12

/**
 * Actions of a selection
 * @param {MenuItem[]} items - Entries
 * @param {number} count - Selected elements
 * @return {JSX.Element}
 */

export const SelectionMenu = ({ items, count }: SelectionMenuProps) => {
  const panel = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null)

  // Sit beside first pick
  useLayoutEffect(() => {
    const node = panel.current
    const anchor = document.querySelector('[data-picked]')
    if (!node || !anchor) return

    const target = anchor.getBoundingClientRect()
    const { width, height } = node.getBoundingClientRect()
    const beside =
      target.right + ANCHOR_GAP + width <= window.innerWidth - EDGE_MARGIN
        ? target.right + ANCHOR_GAP
        : target.left - ANCHOR_GAP - width
    const top = Math.min(target.top, window.innerHeight - height - EDGE_MARGIN)

    setPosition({
      left: Math.max(EDGE_MARGIN, beside),
      top: Math.max(EDGE_MARGIN, top),
    })
  }, [count])

  const shown = items.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  )

  // A separator opens a new group
  const groups = shown.reduce<(typeof shown)[]>((all, item) => {
    if (all.length === 0 || item.separatorBefore) all.push([])
    all[all.length - 1].push(item)

    return all
  }, [])

  return (
    <FloatingLayer>
      <div
        ref={panel}
        role="menu"
        aria-label={SELECTION_COPY.label}
        className={SELECTION_MENU_STYLES.panel}
        style={position ?? { left: EDGE_MARGIN, top: EDGE_MARGIN, visibility: 'hidden' }}
      >
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={SELECTION_COPY.search}
          aria-label={SELECTION_COPY.search}
          className={SELECTION_MENU_STYLES.search}
        />
        <div className={NESTED_BOX.group}>
          <p className={SELECTION_MENU_STYLES.heading}>{SELECTION_COPY.label}</p>
          {shown.length === 0 && (
            <p className={SELECTION_MENU_STYLES.empty}>{SELECTION_COPY.none}</p>
          )}
        </div>
        {groups.map((group) => (
          <div key={group[0].id} className={NESTED_BOX.group}>
            <GlidingHighlight />
            {group.map((item) => {
              const Icon = item.icon ? ICONS[item.icon] : null

              return (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  data-danger={item.danger || undefined}
                  onClick={item.onSelect}
                  className={cn(
                    SELECTION_MENU_STYLES.item,
                    item.danger && SELECTION_MENU_STYLES.danger
                  )}
                >
                  {Icon && <Icon className={SELECTION_MENU_STYLES.icon} aria-hidden="true" />}
                  {item.label}
                  {item.shortcut && (
                    <span className={SELECTION_MENU_STYLES.shortcut}>{item.shortcut}</span>
                  )}
                </button>
              )
            })}
          </div>
        ))}
        <p className={SELECTION_MENU_STYLES.footer}>{SELECTION_COPY.count(count)}</p>
      </div>
    </FloatingLayer>
  )
}
