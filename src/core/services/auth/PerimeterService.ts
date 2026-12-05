import 'server-only'

import { cache } from 'react'

import { prisma } from '@/core/lib/db'
import { readLedCreatorIds } from '@/core/services/auth/LeadService'

// Responsable teams widen to creator
const leadPerimeter = cache(async (accountId: string): Promise<string[]> => {
  const teams = await prisma.team.findMany({
    where: { leads: { some: { accountId } }, archived: false },
    select: { youtuberId: true },
  })

  return teams.map((team) => team.youtuberId).filter((id): id is string => id !== null)
})

/**
 * Creators within one perimeter
 * @param {string} accountId - Account identifier
 * @param {string[]} assignedIds - Assigned creators
 * @param {boolean} isResponsable - Holds the lead level
 * @return {Promise<string[]>} - Creator identifiers
 */

export const readPerimeter = async (
  accountId: string,
  assignedIds: string[],
  isResponsable: boolean
): Promise<string[]> => {
  if (!isResponsable) return assignedIds

  const [ledTeams, anchored] = await Promise.all([
    leadPerimeter(accountId),
    readLedCreatorIds(accountId),
  ])

  return [...new Set([...assignedIds, ...ledTeams, ...anchored])]
}
