'use client'

import { useRouter } from 'next/navigation'

import { useIsMobileShell } from '@/core/hooks/interaction/layout/measure/useBreakpoint'
import { NudgeBubble } from '@/composites/notifications/NudgeBubble'
import {
  isIdentityAlert,
  useIdentityAlert,
} from '@/core/hooks/interaction/state/recruitment/useIdentityAlert'
import { useBeaconSpot } from '@/core/hooks/interaction/layout/measure/useBeaconSpot'
import { useNotificationNudges } from '@/core/hooks/data/system/useNotificationNudges'
import { apiPatch } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { NUDGE_SETTINGS } from '@/declarations/configurations/settings'
import { NOTIFICATION_COPY } from '@/declarations/notifications/copy'
import { notificationHref, notificationText } from '@/utils/format/domains/notifications'
import { beaconOf } from '@/declarations/ui/decor/beacons'
import { NUDGE } from '@/declarations/ui/blocks'
import { ICONS } from '@/declarations/ui/glyphs/icons'

/**
 * Live notification bubbles
 * @return {JSX.Element | null}
 */

export const NudgeHost = () => {
  const router = useRouter()
  // Bubbles point at rail entries, a phone has none
  const isMobile = useIsMobileShell()
  const { queue, shift } = useNotificationNudges(!isMobile)
  const CloseIcon = ICONS.close

  const entry = queue[0] ?? null
  useIdentityAlert(entry, shift)
  const href = entry ? notificationHref(entry) : null
  const label = entry ? notificationText(entry) : null
  const spot = useBeaconSpot(entry !== null && !isMobile, beaconOf(href))

  if (isMobile || !entry || isIdentityAlert(entry) || !label || !spot) return null

  return (
    <div
      className={NUDGE.anchor}
      style={{
        top: spot.top,
        left: spot.left,
        maxWidth: `calc(100vw - ${spot.left + NUDGE_SETTINGS.edgePx}px)`,
      }}
    >
      <NudgeBubble key={entry.id} onGone={shift}>
        {(fold) => (
          <>
            <button
              type="button"
              className={NUDGE.label}
              onClick={() => {
                fold()
                void apiPatch(API_ROUTES.notification(entry.id), {}).catch(() => undefined)
                if (href) router.push(href)
              }}
            >
              {label}
            </button>
            <button
              type="button"
              className={NUDGE.close}
              aria-label={NOTIFICATION_COPY.close}
              onClick={fold}
            >
              <CloseIcon className={NUDGE.closeIcon} aria-hidden="true" />
            </button>
          </>
        )}
      </NudgeBubble>
    </div>
  )
}
