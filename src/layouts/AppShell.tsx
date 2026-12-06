'use client'

import type { ReactNode } from 'react'
import { WindowFrame } from '@/components/structures/page/WindowFrame'
import { MobileHold } from '@/components/structures/overlays/MobileHold'
import { PlayEntry } from '@/composites/play/entry/PlayEntry'
import { BrandSplash } from '@/composites/splash/BrandSplash'
import { NudgeHost } from '@/composites/notifications/NudgeHost'
import { RecapHost } from '@/composites/recap/RecapHost'
import { FrameSnow, useChristmas } from '@/composites/season/christmas'
import { PlayInviteHost } from '@/composites/play/invites/PlayInviteHost'
import { AccessSignalListener } from '@/composites/access/AccessSignalListener'
import { FeatureGate } from '@/composites/features/FeatureGate'
import { LiveSignalListener } from '@/composites/lives/board/LiveSignalListener'
import { SealDialog } from '@/composites/security/SealDialog'
import { TourHost } from '@/composites/tour/TourHost'
import { LeftSidebar } from '@/composites/shell/LeftSidebar'
import { DockSwipe } from '@/composites/shell/mobile/DockSwipe'
import { MobileDock } from '@/composites/shell/mobile/MobileDock'
import { MobileTopBar } from '@/composites/shell/mobile/MobileTopBar'
import { OfflineBanner } from '@/composites/pwa/OfflineBanner'
import { NexusLauncher } from '@/composites/nexus/NexusLauncher'
import { PwaHost } from '@/composites/pwa/PwaHost'
import { LiveAskHost } from '@/composites/lives/ask/LiveAskHost'
import { AssistantDock } from '@/composites/search/assistant/AssistantDock'
import { SealProvider } from '@/managers/infrastructure/Security/SealManager'
import { useAuthContext } from '@/managers/infrastructure/Security/AuthManager'
import { frameToneOf } from '@/declarations/access/views'
import { beaconProps } from '@/declarations/ui/decor/beacons'
import { TOUR_BEACONS } from '@/declarations/tour/beacons'
import type { HeldRoutes } from '@/declarations/ui/responsive'
import { APP_SHELL, LEFT_SIDEBAR } from '@/declarations/ui/blocks'
import { useAutoRefresh } from '@/core/hooks/interaction/state/useAutoRefresh'
import { useFeatures } from '@/managers/front-end/FeaturesManager'
import { NexusProvider } from '@/managers/front-end/NexusManager'
import { RailSlotProvider, useRailSlot } from '@/managers/front-end/RailSlotManager'
import { TourProvider } from '@/managers/front-end/TourManager'
import type { ViewContext } from '@/types/people/access'
import type { SealState, TwoFactorState } from '@/types/system/security'
import type { TourState } from '@/types/organisation/tour'
import { Permissions } from '@/utils/constants/access/permissions'

export interface AppShellProps {
  unreadCount: number
  viewContext: ViewContext
  twoFactor: TwoFactorState
  seal: SealState
  tour: TourState | null
  heldRoutes: HeldRoutes
  isPushReady: boolean
  isNexusReady: boolean
  children: ReactNode
}

/**
 * Chrome of the signed-in dashboard
 * @param {number} unreadCount - Unopened notifications resolved server-side
 * @param {ViewContext} viewContext - View resolved server-side
 * @param {TwoFactorState} twoFactor - Enrolment state resolved server-side
 * @param {SealState} seal - Unlock window resolved server-side
 * @param {TourState | null} tour - First visit resolved server-side
 * @param {HeldRoutes} heldRoutes - Areas held back on small screens
 * @param {boolean} isPushReady - Pushes configured on the server
 * @param {boolean} isNexusReady - Console open to this member
 * @param {ReactNode} children - Routed page content
 * @return {JSX.Element}
 */

export const AppShell = ({
  unreadCount,
  viewContext,
  twoFactor,
  seal,
  tour,
  heldRoutes,
  isPushReady,
  isNexusReady,
  children,
}: AppShellProps) => {
  return (
    <NexusProvider isReady={isNexusReady}>
      <RailSlotProvider>
        <BrandSplash />
        <PlayEntry />
        {/* Visit reset from server */}
        <TourProvider key={String(tour !== null && !tour.isIntroSeen)} initial={tour}>
          <AppShellFrame
            unreadCount={unreadCount}
            viewContext={viewContext}
            twoFactor={twoFactor}
            seal={seal}
            heldRoutes={heldRoutes}
            isPushReady={isPushReady}
            isNexusReady={isNexusReady}
          >
            {children}
          </AppShellFrame>
        </TourProvider>
      </RailSlotProvider>
    </NexusProvider>
  )
}

/**
 * Shell inside the rail slot
 * @param {Omit<AppShellProps, 'tour'>} props - Shell props
 * @return {JSX.Element}
 */

const AppShellFrame = ({
  unreadCount,
  viewContext,
  twoFactor,
  seal,
  heldRoutes,
  isPushReady,
  isNexusReady,
  children,
}: Omit<AppShellProps, 'tour'>) => {
  const { session, can } = useAuthContext()
  const { isClaimed, isBare, setSlot } = useRailSlot()
  const { isOpen } = useFeatures()
  const isFestive = useChristmas() && !isBare

  useAutoRefresh()

  return (
    <SealProvider initialState={twoFactor} initialSeal={seal}>
      <div
        className={isBare ? APP_SHELL.frameBare : APP_SHELL.frame}
        data-tone={frameToneOf(viewContext.view)}
        data-season={isFestive ? 'christmas' : undefined}
      >
        {isFestive && <FrameSnow />}
        {isBare ? null : isClaimed ? (
          <aside className={LEFT_SIDEBAR.rail}>
            <div ref={setSlot} className={LEFT_SIDEBAR.slot} />
          </aside>
        ) : (
          <LeftSidebar viewContext={viewContext} unreadCount={unreadCount} />
        )}
        {!isBare && <WindowFrame />}

        <div className={APP_SHELL.main}>
          <OfflineBanner />
          {session && <MobileTopBar />}
          <main className={APP_SHELL.content} {...beaconProps(TOUR_BEACONS.page)}>
            <MobileHold routes={heldRoutes}>
              {session ? (
                <DockSwipe viewContext={viewContext} held={heldRoutes.phone}>
                  <FeatureGate>{children}</FeatureGate>
                </DockSwipe>
              ) : (
                <FeatureGate>{children}</FeatureGate>
              )}
            </MobileHold>
          </main>
        </div>

        <SealDialog />
        {session && (
          <MobileDock
            session={session}
            viewContext={viewContext}
            unreadCount={unreadCount}
            held={heldRoutes.phone}
          />
        )}
        {session && <PwaHost isPushReady={isPushReady} />}
        {session && isNexusReady && <NexusLauncher />}
        {session && <NudgeHost />}
        {session && !isBare && isOpen('recap') && <RecapHost />}
        {session && !isBare && isOpen('assistant') && <LiveAskHost />}
        {session && !isBare && isOpen('assistant') && <AssistantDock viewContext={viewContext} />}
        {session && !isBare && can(Permissions.PlayAccess) && isOpen('play.notices') && (
          <PlayInviteHost />
        )}
        {session && isOpen('tour') && <TourHost />}
        {session && <AccessSignalListener />}
        {session && can(Permissions.LiveRead) && <LiveSignalListener />}
      </div>
    </SealProvider>
  )
}
