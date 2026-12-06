'use client'

import Link from '@/components/elements/navigation/AppLink'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { BottomSheet } from '@/components/structures/overlays/BottomSheet'
import { RailNav } from '@/composites/shell/rail/RailNav'
import { RailShortcuts } from '@/composites/shell/rail/RailShortcuts'
import { SantaHat, useChristmas } from '@/composites/season/christmas'
import { useRailEntries } from '@/core/hooks/interaction/layout/useRailEntries'
import { ROUTES } from '@/declarations/navigation'
import { CREATOR_MENU, NAV_SHEET } from '@/declarations/ui/blocks'
import { NAV_COPY } from '@/declarations/ui/copy/navigation/menu'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { BOTTOM_SHEET } from '@/declarations/ui/variants'
import { useTour } from '@/managers/front-end/TourManager'
import type { ViewContext } from '@/types/people/access'
import type { SessionUser } from '@/types/people/auth'

export interface NavSheetProps {
  open: boolean
  viewContext: ViewContext
  unreadCount: number
  session: SessionUser
  onClose: () => void
  // Opens the account box
  onAccount: () => void
}

/**
 * Rail pages sheet from bottom
 * @param {boolean} open - Sheet is mounted
 * @param {ViewContext} viewContext - View resolved server-side
 * @param {number} unreadCount - Unopened notifications resolved server-side
 * @param {SessionUser} session - Signed-in member
 * @param {() => void} onClose - Dismiss handler
 * @param {() => void} onAccount - Opens the account box
 * @return {JSX.Element | null}
 */

export const NavSheet = ({
  open,
  viewContext,
  unreadCount,
  session,
  onClose,
  onAccount,
}: NavSheetProps) => {
  const pathname = usePathname()
  const { isTouring } = useTour()
  const { shortcuts, groups } = useRailEntries(viewContext)
  const BellIcon = ICONS.bell
  const isFestive = useChristmas()

  // Page reached closes sheet
  useEffect(() => {
    onClose()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={NAV_COPY.menuTitle}
      figure={
        <>
          <h2 className={BOTTOM_SHEET.figureTitle} aria-hidden="true">
            {NAV_COPY.menuTitle}
          </h2>
          <p className={BOTTOM_SHEET.figureLine}>{NAV_COPY.menuLine}</p>
        </>
      }
    >
      {/* Link tap leaves sheet */}
      <div
        className={NAV_SHEET.stack}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a')) onClose()
        }}
      >
        <div className={NAV_SHEET.accountRow}>
          <button
            type="button"
            aria-label={NAV_COPY.account}
            onClick={onAccount}
            className={NAV_SHEET.account}
          >
            <span className={CREATOR_MENU.portrait}>
              <Avatar name={session.displayName} src={session.avatarUrl} size="sm" />
              {isFestive && <SantaHat className="xmas-hat-portrait" />}
            </span>
            <span className={NAV_SHEET.accountName}>{session.displayName}</span>
          </button>
          <Link
            href={ROUTES.notifications}
            aria-label={NAV_COPY.notifications}
            className={NAV_SHEET.notifications}
          >
            <BellIcon className={NAV_SHEET.notificationsIcon} aria-hidden="true" />
            {unreadCount > 0 && <span className={NAV_SHEET.dot} aria-hidden="true" />}
          </Link>
        </div>
        <RailShortcuts items={shortcuts} isUnlocking={isTouring} />
        <RailNav
          groups={groups}
          isCompact={false}
          isTouring={isTouring}
          live={viewContext.live}
          mentions={viewContext.mentions}
        />
      </div>
    </BottomSheet>
  )
}
