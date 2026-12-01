import type { Metadata } from 'next'

import { JoinTalk } from '@/composites/pwa/join/JoinTalk'
import { requireUser } from '@/core/wrappers/requireUser'
import { JOIN_COPY } from '@/declarations/pwa/join'
import { VAPID_KEYS, isPushConfigured } from '@/declarations/pwa/vapid'

export const metadata: Metadata = { title: JOIN_COPY.title }

/**
 * Install talk inside Memora Intelligence
 * @return {Promise<JSX.Element>} - Page
 */

export default async function IntelligenceAppPage() {
  // Open to every member
  await requireUser()

  return (
    <JoinTalk isSignedIn isEmbedded publicKey={isPushConfigured() ? VAPID_KEYS.publicKey : null} />
  )
}
