import 'server-only'

import { isActualGlobal, isActualLead } from '@/core/lib/auth/simulation'
import { readPerimeter } from '@/core/services/auth/PerimeterService'
import type { ActualIdentity } from '@/types/people/auth'

/**
 * Creators a simulated level reaches
 * @param {string} accountId - Account identifier
 * @param {ActualIdentity} actual - Real identity
 * @param {string | null} active - Creator picked
 * @return {Promise<string[]>} - Creator identifiers
 */

export const simulatedCreatorIds = async (
  accountId: string,
  actual: ActualIdentity,
  active: string | null
): Promise<string[]> => {
  if (!active) return actual.youtuberIds

  // Only creator member truly reaches
  if (isActualGlobal(actual)) return [active]

  const reachable = await readPerimeter(accountId, actual.youtuberIds, isActualLead(actual))

  return reachable.includes(active) ? [active] : actual.youtuberIds
}
