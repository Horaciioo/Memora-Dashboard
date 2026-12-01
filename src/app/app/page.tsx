import type { Metadata } from 'next'

import { JoinPublic } from '@/composites/pwa/join/JoinPublic'
import { getSession } from '@/core/lib/auth/getSession'
import { JOIN_COPY } from '@/declarations/pwa/join'
import { VAPID_KEYS, isPushConfigured } from '@/declarations/pwa/vapid'

export const metadata: Metadata = { title: JOIN_COPY.title, description: JOIN_COPY.description }

/**
 * Install link shared with the team
 * @return {Promise<JSX.Element>}
 */

export default async function AppPage() {
  const session = await getSession()

  return (
    <JoinPublic
      isSignedIn={Boolean(session)}
      publicKey={isPushConfigured() ? VAPID_KEYS.publicKey : null}
    />
  )
}
