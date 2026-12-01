import 'server-only'

import { isActualGlobal } from '@/core/lib/auth/simulation'
import { readLedCreators } from '@/core/services/auth/LeadService'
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

  // Only a creator the member truly reaches
  const led = isActualGlobal(actual) ? [] : await readLedCreators(accountId)
  const reachable = [...actual.youtuberIds, ...led.map((creator) => creator.id)]

  return isActualGlobal(actual) || reachable.includes(active) ? [active] : actual.youtuberIds
}
