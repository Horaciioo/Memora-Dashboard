'use client'

import AppLink from '@/components/elements/navigation/AppLink'
import { LeaveModViewButton } from '@/composites/modview/LeaveModViewButton'
import { MODVIEW_MOBILE_COPY as COPY } from '@/declarations/modview/mobile'
import { ROUTES } from '@/declarations/navigation'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_MOBILE } from '@/declarations/ui/variants'

export interface MobileHeaderProps {
  title: string
  icon: IconName
  // Corner where page puts controls
  slotRef: (element: HTMLElement | null) => void
  leaveLiveId?: string
}

/**
 * Page title
 * @param {MobileHeaderProps} props - Header props
 * @return {JSX.Element}
 */

export const MobileHeader = ({
  title,
  icon,
  slotRef,
  leaveLiveId,
}: MobileHeaderProps) => {
  const ExitIcon = ICONS.signOut
  const PageIcon = ICONS[icon]

  return (
    <header className={MODVIEW_MOBILE.header}>
      <span className={MODVIEW_MOBILE.headerTile} aria-hidden="true">
        <PageIcon className={MODVIEW_MOBILE.headerIcon} />
      </span>
      <h1 className={MODVIEW_MOBILE.headerTitle}>{title}</h1>
      <div ref={slotRef} className={MODVIEW_MOBILE.slot} />
      {leaveLiveId ? (
        <LeaveModViewButton liveId={leaveLiveId} />
      ) : (
        <AppLink
          href={ROUTES.dashboard}
          className={MODVIEW_MOBILE.exit}
          aria-label={COPY.leave}
          title={COPY.leave}
        >
          <ExitIcon className={MODVIEW_MOBILE.exitIcon} aria-hidden="true" />
        </AppLink>
      )}
    </header>
  )
}
