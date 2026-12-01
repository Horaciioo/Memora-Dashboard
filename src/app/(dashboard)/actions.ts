'use server'

import { refresh } from 'next/cache'

import {
  dropAutoCreator,
  readActiveCreator,
  writeActiveCreator,
  writeNavigationView,
} from '@/core/lib/auth/activeCreator'
import { simulatedRoleOf } from '@/core/lib/auth/simulation'
import { forbidden } from '@/core/lib/errors'
import { pickableCreators, reachableViews } from '@/core/services/auth/ViewService'
import { requireUser } from '@/core/wrappers/requireUser'
import { isNavigationView } from '@/declarations/navigation'

/**
 * Switch the rail view
 * @param {string} view - Rail view
 * @return {Promise<void>} - Switched
 */

export async function switchView(view: string): Promise<void> {
  const { session } = await requireUser()

  // View outside level unlocks not written
  if (!isNavigationView(view) || !reachableViews(session).includes(view)) throw forbidden()

  await writeNavigationView(view)

  // Lower view needs a creator
  const isLower = Boolean(simulatedRoleOf(view, session.actual))
  if (isLower && !(await readActiveCreator())) {
    const [first] = await pickableCreators(session)
    if (first) await writeActiveCreator(first.id, true)
  }
  // Back home
  if (!isLower) await dropAutoCreator()

  refresh()
}

/**
 * Pin the creator
 * @param {string | null} youtuberId - Creator identifier
 * @return {Promise<void>} - Pinned
 */

export async function pickCreator(youtuberId: string | null): Promise<void> {
  const { session } = await requireUser()

  if (youtuberId !== null) {
    const creators = await pickableCreators(session)

    // Creator outside perimeter never shows
    if (!creators.some((creator) => creator.id === youtuberId)) throw forbidden()
  }

  await writeActiveCreator(youtuberId)
  refresh()
}
