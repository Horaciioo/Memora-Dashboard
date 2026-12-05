'use client'

import Link from '@/components/elements/navigation/AppLink'
import { usePagePath } from '@/core/hooks/interaction/layout/usePagePath'
import { useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { MobileCrumbs } from '@/components/structures/page/header/MobileCrumbs'
import { TOP_BAR_CRUMBS_HOST_ID } from '@/declarations/ui/decor/banners/hosts'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { APP_SHELL } from '@/declarations/ui/blocks'
import { RECORD_LABELS, SEGMENT_LABELS, groupLabelOfPath } from '@/declarations/navigation'
import { NAV_COPY } from '@/declarations/ui/copy/navigation/menu'
import { useBreadcrumbOverrides, useBreadcrumbTabs } from '@/managers/front-end'

export interface BreadcrumbsProps {
  // Names the page on screen
  current: string
}

// Host never changes under a page
const subscribeNothing = () => () => {}

/**
 * Path trail built from current URL
 * @param {string} current - Label of the last crumb
 * @return {JSX.Element}
 */

export const Breadcrumbs = ({ current }: BreadcrumbsProps) => {
  const pathname = usePagePath()
  const overrides = useBreadcrumbOverrides()
  // Phone top bar carries trail
  const host = useSyncExternalStore(
    subscribeNothing,
    () => document.getElementById(TOP_BAR_CRUMBS_HOST_ID),
    () => null
  )
  const segments = pathname.split('/').filter((segment) => segment.length > 0)

  const tabs = useBreadcrumbTabs()
  const lastIndex = segments.length - 1

  // Rebuild ancestors so crumbs stay clickable
  const items = segments.flatMap((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join('/')}`

    // Raw segment is a record id
    const stand = RECORD_LABELS[segments[index - 1]] ?? NAV_COPY.crumbRecord
    const label =
      index === lastIndex
        ? (overrides[href] ?? current)
        : (overrides[href] ?? SEGMENT_LABELS[segment] ?? stand)

    // Tabs left open follow the page
    const open = Object.entries(tabs[href] ?? {}).map(([strip, tab]) => ({
      key: `${href}#${strip}`,
      label: tab.label,
      href,
      isTab: true,
    }))

    return [{ key: href, label, href, isTab: false }, ...open]
  })

  const Separator = ICONS.next
  const category = groupLabelOfPath(pathname)

  // Everything before last item leads back
  const trail = [
    ...(category ? [{ label: category }] : []),
    ...items.map((item, index) => ({
      label: item.label,
      href: index === items.length - 1 ? undefined : item.href,
    })),
  ]

  return (
    <>
      {host && createPortal(<MobileCrumbs trail={trail} />, host)}
      <nav aria-label={NAV_COPY.breadcrumbs} className={APP_SHELL.breadcrumbs}>
        {category && (
          <span className={APP_SHELL.crumb}>
            <span className={APP_SHELL.crumbCategory}>{category}</span>
            <Separator className={APP_SHELL.crumbSeparator} aria-hidden="true" />
          </span>
        )}
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <span key={item.key} className={APP_SHELL.crumb}>
              {index > 0 && <Separator className={APP_SHELL.crumbSeparator} aria-hidden="true" />}
              {isLast ? (
                <span className={APP_SHELL.crumbCurrent} aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className={APP_SHELL.crumbLink}>
                  {item.label}
                </Link>
              )}
            </span>
          )
        })}
      </nav>
    </>
  )
}
