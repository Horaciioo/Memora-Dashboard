'use client'

import { Button } from '@/components/elements/actions/Button'
import AppLink from '@/components/elements/navigation/AppLink'
import { usePushDevice, useInstallState } from '@/core/hooks/pwa'
import { useInstallHintStore } from '@/core/store/pwa'
import { ROUTES } from '@/declarations/navigation'
import { INSTALL_COPY } from '@/declarations/pwa/copy'
import { JOIN_COPY } from '@/declarations/pwa/join'
import { PWA_STYLES } from '@/declarations/ui/variants'

/**
 * Installed app still without notifications
 * @return {JSX.Element | null}
 */

export const PushAsk = () => {
  const { route } = useInstallState()
  const { support } = usePushDevice(null)
  const { isSnoozed, snooze } = useInstallHintStore()
  const isDue =
    route === 'installed' &&
    support === 'available' &&
    !isSnoozed &&
    Notification.permission === 'default'
  if (!isDue) return null

  return (
    <aside className={PWA_STYLES.hint} aria-label={JOIN_COPY.askTitle}>
      <span className={PWA_STYLES.hintWash} aria-hidden="true" />
      <div className={PWA_STYLES.hintBody}>
        <p className={PWA_STYLES.hintTitle}>{JOIN_COPY.askTitle}</p>
        <p className={PWA_STYLES.hintLead}>{JOIN_COPY.askLead}</p>
      </div>
      <div className={PWA_STYLES.hintActions}>
        <AppLink href={ROUTES.app} className="w-full text-center font-semibold underline">
          {JOIN_COPY.askAction}
        </AppLink>
        <div className={PWA_STYLES.hintSecondary}>
          <Button variant="ghost" onClick={snooze}>
            {INSTALL_COPY.hintLater}
          </Button>
        </div>
      </div>
    </aside>
  )
}
