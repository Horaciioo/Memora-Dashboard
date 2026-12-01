import 'server-only'

import { readSeatStates } from '@/core/services/recruitment/readers/SeatReader'
import type { PermissionHelpers } from '@/types/people/auth'
import { Permissions } from '@/utils/constants/access/permissions'

/**
 * How a member reaches a session
 * @typedef {'read' | 'observe'} RecruitmentMode
 */

export type RecruitmentMode = 'read' | 'observe'

/**
 * How member reaches session
 * @param {PermissionHelpers} access - Permission helpers
 * @param {string} accountId - Member
 * @param {string} sessionId - Session identifier
 * @return {Promise<RecruitmentMode | null>} - Mode
 */

export const recruitmentModeOf = async (
  access: PermissionHelpers,
  accountId: string,
  sessionId: string
): Promise<RecruitmentMode | null> => {
  if (access.can(Permissions.RecruitmentManage)) return 'read'

  // A temporary seat opens one session
  const state = (await readSeatStates(accountId, sessionId)).get(sessionId)
  if (!state) return null
  if (state.recruiting && access.can(Permissions.RecruitmentRead)) return 'read'

  return state.recruiting || state.observing || state.archived ? 'observe' : null
}
