import { headers } from 'next/headers'
import { Suspense } from 'react'
import type { ReactNode } from 'react'
import { AppShell } from '@/layouts/AppShell'
import { AuthShell } from '@/layouts/AuthShell'
import { HistoryConsentGate } from '@/composites/consent/HistoryConsentGate'
import { countUnread } from '@/core/services/system/NotificationService'
import { readSealState } from '@/core/services/auth/SealService'
import { readTwoFactorState } from '@/core/services/auth/TwoFactorService'
import { readViewContext } from '@/core/services/auth/ViewService'
import { needsHistoryConsent } from '@/core/services/preferences/ConsentService'
import { readTourState } from '@/core/services/tour/TourService'
import { readClosedFeatures } from '@/core/services/features'
import { maintenanceFor } from '@/core/services/system/monitoring/MaintenanceModeService'
import { requireUser } from '@/core/wrappers/requireUser'
import { LogoutButton } from '@/composites/auth/LogoutButton'
import { VisitTracker } from '@/composites/shell/VisitTracker'
import { GuideHost } from '@/composites/shell/GuideHost'
import { openRoutes } from '@/core/lib/tour/progress'
import { FeaturesProvider } from '@/managers/front-end/FeaturesManager'
import { isPathOpenIn } from '@/declarations/features'
import { NavigationViews, visibleNavGroups } from '@/declarations/navigation'
import { PATH_HEADER } from '@/declarations/system/security/securityHeaders'
import { APP_ENVIRONMENT } from '@/declarations/system/infrastructure/environments'
import { heldRoutes } from '@/declarations/ui/responsive'
import { isNexusConfigured } from '@/declarations/nexus/owner'
import { isPushConfigured } from '@/declarations/pwa/vapid'
import { PENDING_ACCOUNT_COPY } from '@/declarations/onboarding/copy'
import { MAINTENANCE_COPY } from '@/declarations/system/maintenanceCopy'
import { CONSENT_COPY } from '@/declarations/ui/copy/privacy'
import { MemberStatuses } from '@/utils/constants/access/hierarchy'

/**
 * Dashboard shell shared by every route in this group
 * @param {Object} props - Layout props
 * @param {ReactNode} props.children - Routed page content
 * @return {Promise<JSX.Element>} - App shell
 */

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { session, access } = await requireUser()

  // Members wait outside while the owner works
  const maintenance = await maintenanceFor(session.discordId)
  if (maintenance) {
    return (
      <AuthShell
        title={MAINTENANCE_COPY.title}
        subtitle={maintenance.message ?? MAINTENANCE_COPY.lead}
      >
        {maintenance.until && (
          <p className="text-sm text-[var(--color-ink-subtle)]">
            {MAINTENANCE_COPY.until} {maintenance.until.toLocaleString('fr-FR')}
          </p>
        )}
      </AuthShell>
    )
  }

  // Nothing of the dashboard opens before the agreement is on record
  if (needsHistoryConsent(session)) {
    return (
      <AuthShell title={CONSENT_COPY.title} subtitle={CONSENT_COPY.lead}>
        <HistoryConsentGate />
      </AuthShell>
    )
  }

  // An account opened by a link waits for a responsable before the shell opens
  if (session.status === MemberStatuses.Pending) {
    return (
      <AuthShell title={PENDING_ACCOUNT_COPY.title} subtitle={PENDING_ACCOUNT_COPY.lead}>
        <div className="flex flex-col gap-4">
          <p className="text-sm text-[var(--color-ink-subtle)]">{PENDING_ACCOUNT_COPY.body}</p>
          <LogoutButton />
        </div>
      </AuthShell>
    )
  }

  // The visit covers what the member's role and functions open, whatever the view on screen
  const closed = await readClosedFeatures(access.isSystem)
  const open = openRoutes(
    visibleNavGroups(NavigationViews.Moderation, session, access.can, (path) =>
      isPathOpenIn(closed, path)
    )
  )
  // A hard load never runs a page whose feature is off, the gate covers soft navigation
  const hardPath = (await headers()).get(PATH_HEADER) ?? ''
  const isHeld = !isPathOpenIn(closed, hardPath)

  const [unreadCount, viewContext, twoFactor, seal, tour] = await Promise.all([
    countUnread(session.id),
    readViewContext(session, access),
    readTwoFactorState(session.id),
    readSealState(),
    readTourState(session, open),
  ])

  return (
    <FeaturesProvider closed={closed} isAdmin={access.isSystem} canSwitch={session.isRoot}>
      <AppShell
        unreadCount={unreadCount}
        viewContext={viewContext}
        twoFactor={twoFactor}
        seal={seal}
        tour={tour}
        heldRoutes={heldRoutes(APP_ENVIRONMENT)}
        isPushReady={isPushConfigured()}
        isNexusReady={session.isRoot && isNexusConfigured()}
      >
        {isHeld ? null : children}
        <VisitTracker />
        <Suspense fallback={null}>
          <GuideHost />
        </Suspense>
      </AppShell>
    </FeaturesProvider>
  )
}
