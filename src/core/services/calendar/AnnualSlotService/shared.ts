import 'server-only'
import { prisma } from '@/core/lib/db'
import { PriorityNames } from '@/declarations/reference/fixed'
import { GONE_MEMBER_STATUSES, MemberRoles } from '@/utils/constants/access/hierarchy'

// Priority & platform of review projects
export const PROJECT_PRIORITY = PriorityNames.Normal

export const PROJECT_PLATFORM = 'Discord'

// Key of annual review project
export const PROJECT_KEY = 'annual-reviews:'

/**
 * What opening slot series made
 * @typedef {Object} OpenedSlots
 * @property {string} projectId - Project of the series
 * @property {number} number - Number of the series
 * @property {string} firstDay - First ISO day
 */

export interface OpenedSlots {
  projectId: string
  number: number
  firstDay: string
}

/**
 * Moderators sitting in a team
 * @param {string} teamId - Team identifier
 * @return {Promise<string[]>} - Account identifiers
 */

export const moderatorsOfTeam = async (teamId: string): Promise<string[]> =>
  (
    await prisma.account.findMany({
      where: {
        role: MemberRoles.Moderateur,
        status: { notIn: GONE_MEMBER_STATUSES },
        teamMemberships: { some: { teamId } },
      },
      select: { id: true },
    })
  ).map((row) => row.id)

/**
 * Responsables of moderator teams
 * @param {string} accountId - Moderator
 * @return {Promise<string[]>} - Account identifiers
 */

export const leadsOf = async (accountId: string): Promise<string[]> => {
  const leads = await prisma.teamLead.findMany({
    where: { team: { archived: false, members: { some: { accountId } } } },
    select: { accountId: true },
  })

  return [...new Set(leads.map((lead) => lead.accountId))]
}

/**
 * Every Responsable
 * @return {Promise<string[]>} - Account identifiers
 */

export const everyResponsable = async (): Promise<string[]> =>
  (
    await prisma.account.findMany({
      where: { role: MemberRoles.Responsable, status: { notIn: GONE_MEMBER_STATUSES } },
      select: { id: true },
    })
  ).map((row) => row.id)
