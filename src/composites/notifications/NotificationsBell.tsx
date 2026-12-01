'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { useNotificationFeed } from '@/core/hooks/data/system/useNotificationFeed'
import { useNotificationsStore } from '@/core/store/notifications'
import { NOTIFICATION_SETTINGS } from '@/declarations/configurations/settings'
import { NOTIFICATION_COPY } from '@/declarations/notifications/copy'
import { beaconProps, NOTIFICATIONS_BEACON } from '@/declarations/ui/decor/beacons'
import { RAIL_POPOVER } from '@/declarations/ui/blocks'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { BUTTON_STYLES, NOTIFICATION_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

// Window built only once the bell is first rung
const NotificationsPanel = dynamic(
  () =>
    import('@/composites/notifications/NotificationsPanel').then((mod) => mod.NotificationsPanel),
  { ssr: false }
)

export interface NotificationsBellProps {
  initialUnread: number
  iconClassName?: string
}

/**
 * Bell of the rail
 * @param {number} initialUnread - Unopened count resolved server-side
 * @param {string} [iconClassName] - Classes overriding the standard glyph size
 * @return {JSX.Element}
 */

export const NotificationsBell = ({ initialUnread, iconClassName }: NotificationsBellProps) => {
  const feed = useNotificationFeed(
    { entries: [], unread: initialUnread },
    NOTIFICATION_SETTINGS.panelSize
  )
  const [isOpen, setOpen] = useState(false)
  const BellIcon = ICONS.bell

  // Rings for a notification received while the page is open, never twice within the quiet gap
  const [isRinging, setRinging] = useState(false)
  const lastRing = useRef(0)

  useEffect(
    () =>
      useNotificationsStore.subscribe((state, previous) => {
        if (state.arrivals === previous.arrivals) return

        const now = Date.now()
        if (now - lastRing.current < NOTIFICATION_SETTINGS.ringGapMs) return

        lastRing.current = now
        setRinging(true)
      }),
    []
  )

  const close = () => setOpen(false)

  // Escape closes
  useEffect(() => {
    if (!isOpen) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)

    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  const toggle = () => {
    if (isOpen) {
      close()
      return
    }

    feed.load()
    setOpen(true)
  }

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? NOTIFICATION_COPY.close : NOTIFICATION_COPY.open}
        aria-expanded={isOpen}
        title={NOTIFICATION_COPY.title}
        onClick={toggle}
        className={cn(BUTTON_STYLES.base, BUTTON_STYLES.icon, NOTIFICATION_STYLES.trigger)}
        {...beaconProps(NOTIFICATIONS_BEACON)}
      >
        <span
          className={cn('inline-flex', isRinging && 'bell-ring')}
          onAnimationEnd={() => setRinging(false)}
        >
          <BellIcon className={iconClassName ?? 'h-4 w-4 shrink-0'} aria-hidden="true" />
        </span>
        {feed.unread > 0 && <span className={NOTIFICATION_STYLES.pastille} aria-hidden="true" />}
      </button>

      {/* Out of the rail, whose glass would clip the scrim */}
      {isOpen &&
        createPortal(
          <>
            <div className={RAIL_POPOVER.scrim} role="presentation" onMouseDown={close} />
            <NotificationsPanel
              entries={feed.entries.slice(0, NOTIFICATION_SETTINGS.panelSize)}
              unread={feed.unread}
              isLoading={feed.isLoading}
              onOpen={feed.open}
              onReadAll={feed.readAll}
              onLeave={close}
            />
          </>,
          document.body
        )}
    </>
  )
}
