'use client'

import { AppInstallCard } from '@/composites/personal/app/AppInstallCard'
import { useInstallState } from '@/core/hooks/pwa/useInstallState'
import { INTELLIGENCE_STYLES } from '@/declarations/ui/variants'

/**
 * Install card under the tickets
 * @return {JSX.Element | null}
 */

export const InstallStarter = () => {
  const { route } = useInstallState()
  // Hidden inside the app
  if (!route || route === 'installed') return null

  return (
    <div className={INTELLIGENCE_STYLES.install}>
      <AppInstallCard />
    </div>
  )
}
