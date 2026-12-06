'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useBannerHost } from '@/core/hooks/interaction/layout/useBannerHost'
import { PAGE_TABS_HOST_ID } from '@/declarations/ui/decor/banners/hosts'
import { TABS_PLAY, TABS_STYLES, TABS_UNDERLINE } from '@/declarations/ui/variants'
import { ICONS, type IconName } from '@/declarations/ui/glyphs/icons'
import { cn } from '@/utils/classnames'
import { glideDurationMs, prefersReducedMotion } from '@/utils/motion'

export interface TabItem {
  value: string
  label: string
  icon?: IconName
  // Holds at least one rejection
  flagged?: boolean
  // Administration tab
  danger?: boolean
}

export interface TabsProps {
  items: TabItem[]
  value: string
  onChange: (value: string) => void
  label: string
  // Strip centred over its panel
  centered?: boolean
  // Under banner if page has one
  inBanner?: boolean
  // Longer glide & a pulse on arrival
  emphasis?: boolean
  // Pill strip by default
  skin?: keyof typeof TAB_SKINS
  // Phone spans the row
  isFull?: boolean
}

// Looks a strip wears
const TAB_SKINS = { pill: TABS_STYLES, play: TABS_PLAY, underline: TABS_UNDERLINE }

// Last box drawn per strip
const LAST_DRAWN = new Map<string, { left: number; width: number }>()

// Glide length factor
const EMPHASIS_FACTOR = 1.5

/**
 * Horizontal tab strip driving one panel
 * @param {TabItem[]} items - Tabs in display order
 * @param {string} value - Selected tab value
 * @param {(value: string) => void} onChange - Selection handler
 * @param {string} label - Accessible name of the strip
 * @param {boolean} [centered] - Centres the strip
 * @param {boolean} [inBanner] - Sits under the banner
 * @param {boolean} [emphasis] - Slow glide with pulse
 * @param {string} [skin] - Strip look
 * @param {boolean} [isFull] - Spans the row on a phone
 * @return {JSX.Element}
 */

export const Tabs = ({
  items,
  value,
  onChange,
  label,
  centered,
  inBanner,
  emphasis,
  skin = 'pill',
  isFull,
}: TabsProps) => {
  const styles = TAB_SKINS[skin]
  const host = useBannerHost(PAGE_TABS_HOST_ID)
  const tabsRef = useRef(new Map<string, HTMLButtonElement>())
  const listRef = useRef<HTMLDivElement | null>(null)
  const ruleRef = useRef<HTMLSpanElement | null>(null)

  // Rule glides to the open tab
  useLayoutEffect(() => {
    const rule = ruleRef.current
    if (!rule) return

    const target = () => {
      const tab = tabsRef.current.get(value)
      return tab ? { left: tab.offsetLeft, width: tab.offsetWidth } : null
    }

    // Written on the node
    const place = (box: { left: number; width: number }, duration: number) => {
      rule.style.transition =
        duration > 0
          ? [
              `transform ${duration}ms var(--motion-ease-glide)`,
              `width ${duration}ms var(--motion-ease-glide)`,
            ].join(', ')
          : 'none'
      rule.style.width = `${box.width}px`
      rule.style.transform = `translateX(${box.left}px)`
    }

    const end = target()
    if (!end) return

    const from = LAST_DRAWN.get(label)
    const duration = glideDurationMs() * (emphasis ? EMPHASIS_FACTOR : 1)

    if (!from || prefersReducedMotion()) place(end, 0)
    else {
      // Start where the strip left off
      place(from, 0)
      void rule.offsetWidth
      place(end, duration)

      // Pulse restarts on each arrival
      if (emphasis) {
        rule.classList.remove(TABS_STYLES.arrive)
        void rule.offsetWidth
        rule.classList.add(TABS_STYLES.arrive)
      }
    }
    LAST_DRAWN.set(label, end)

    // Layout change snaps rule back
    const observer = new ResizeObserver(() => {
      const next = target()
      const last = LAST_DRAWN.get(label)
      if (!next || (last && last.left === next.left && last.width === next.width)) return

      place(next, 0)
      LAST_DRAWN.set(label, next)
    })
    if (listRef.current) observer.observe(listRef.current)
    tabsRef.current.forEach((node) => observer.observe(node))

    return () => observer.disconnect()
  }, [value, items.length, emphasis, label])

  // Off-screen tab scrolls the strip
  useEffect(() => {
    const list = listRef.current
    const tab = tabsRef.current.get(value)
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return

    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }, [value])

  const strip = (
    <div
      ref={listRef}
      className={cn(styles.list, centered && styles.listCentered, isFull && TABS_STYLES.listFull)}
      role="tablist"
      aria-label={label}
    >
      {items.map((item) => {
        const Icon = item.icon ? ICONS[item.icon] : null
        const isActive = item.value === value

        return (
          <button
            key={item.value}
            ref={(node) => {
              if (node) tabsRef.current.set(item.value, node)
              else tabsRef.current.delete(item.value)
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={item.label}
            onClick={() => onChange(item.value)}
            className={cn(
              styles.tab,
              isFull && TABS_STYLES.tabFull,
              isActive && (item.danger ? styles.activeDanger : styles.active),
              item.danger && !isActive && styles.danger,
              item.flagged && !isActive && !item.danger && styles.flagged
            )}
          >
            <span className={cn(styles.content, isFull && TABS_STYLES.contentFull)}>
              {Icon && (
                <Icon
                  className={cn(
                    styles.icon,
                    !item.danger && !(item.flagged && !isActive) && styles.iconTone
                  )}
                  aria-hidden="true"
                />
              )}
              <span className={cn(styles.label, Icon && styles.labelBeside)}>{item.label}</span>
            </span>
          </button>
        )
      })}
      <span ref={ruleRef} className={styles.indicator} aria-hidden="true" />
    </div>
  )

  return inBanner && host ? createPortal(strip, host) : strip
}
