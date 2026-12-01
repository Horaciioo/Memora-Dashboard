'use client'

import { JoinTalk } from '@/composites/pwa/join/JoinTalk'
import type { JoinTalkProps } from '@/composites/pwa/join/JoinTalk'
import { useInstallOffer, useServiceWorker } from '@/core/hooks/pwa'

/**
 * Install talk outside the dashboard, which brings its own worker
 * @param {JoinTalkProps} props - Talk props
 * @return {JSX.Element}
 */

export const JoinPublic = (props: JoinTalkProps) => {
  useServiceWorker()
  useInstallOffer()

  return <JoinTalk {...props} />
}
