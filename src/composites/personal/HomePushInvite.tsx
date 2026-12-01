'use client'

import { PushDeviceCard } from '@/composites/preferences/push/PushDeviceCard'
import { usePushDevice } from '@/core/hooks/pwa'

export interface HomePushInviteProps {
  publicKey: string | null
}

/**
 * Home card switch pushes on
 * @param {string | null} publicKey - Server push key
 * @return {JSX.Element | null}
 */

export const HomePushInvite = ({ publicKey }: HomePushInviteProps) => {
  const device = usePushDevice(publicKey)

  // Offered when one tap finishes job
  if (!publicKey || device.support !== 'available' || device.endpoint || !device.isChecked) {
    return null
  }

  return (
    <PushDeviceCard
      isOn={false}
      isBusy={device.isBusy}
      blocked={null}
      onEnable={() => void device.enable()}
    />
  )
}
