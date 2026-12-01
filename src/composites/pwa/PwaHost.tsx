'use client'

import { InstallHint } from '@/composites/pwa/InstallHint'
import { PushAsk } from '@/composites/pwa/PushAsk'
import {
  useAppBadge,
  useInstallOffer,
  useNetworkStatus,
  usePushResync,
  useServiceWorker,
  useWorkerMessages,
} from '@/core/hooks/pwa'

export interface PwaHostProps {
  isPushReady: boolean
}

/**
 * Installed app wiring
 * @param {boolean} isPushReady - Pushes configured on the server
 * @return {JSX.Element}
 */

export const PwaHost = ({ isPushReady }: PwaHostProps) => {
  useServiceWorker()
  useWorkerMessages()
  useAppBadge()
  useNetworkStatus()
  useInstallOffer()
  usePushResync(isPushReady)

  return (
    <>
      <InstallHint />
      {isPushReady && <PushAsk />}
    </>
  )
}
