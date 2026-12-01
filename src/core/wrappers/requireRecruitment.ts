import 'server-only'

import { forbidden } from 'next/navigation'

import { recruitmentModeOf } from '@/core/services/recruitment/access'
import { requireUser } from '@/core/wrappers/requireUser'
import type { GuardedSession } from '@/core/wrappers/requireUser'
import type { AccessScope } from '@/core/services/auth/ScopeService'

// Perimeter of an observer
export const OBSERVER_SCOPE: AccessScope = {
  isGlobal: true,
  youtuberIds: [],
  activeYoutuberId: null,
}

/**
 * Guarded recruitment session
 * @typedef {Object} RecruitmentGuard
 * @property {AccessScope} perimeter - Creators reachable
 * @property {boolean} observing - Reads as an observer only
 */

export interface RecruitmentGuard extends GuardedSession {
  perimeter: AccessScope
  observing: boolean
}

/**
 * Open recruitment session as reader
 * @param {string} sessionId - Session identifier
 * @return {Promise<RecruitmentGuard>} - Session
 */

export const requireRecruitment = async (sessionId: string): Promise<RecruitmentGuard> => {
  const guarded = await requireUser()
  const mode = await recruitmentModeOf(guarded.access, guarded.session.id, sessionId)

  if (!mode) forbidden()

  const observing = mode === 'observe'

  return { ...guarded, perimeter: observing ? OBSERVER_SCOPE : await guarded.scope(), observing }
}
