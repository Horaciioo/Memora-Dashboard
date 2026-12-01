import 'server-only'

import { prisma } from '@/core/lib/db'
import { forbidden, immutable, notFound } from '@/core/lib/errors'
import { BELOW_LEAD_ROLES } from '@/core/services/members/MemberService'
import { isRootIdentity } from '@/declarations/access/identity'
import { MEMBER_COPY } from '@/declarations/members/copy'

/**
 * Who is acting
 * @typedef {Object} AdminActor
 * @property {string} id - Account identifier
 * @property {boolean} isAdmin - Sits at admin level
 */

export interface AdminActor {
  id: string
  isAdmin: boolean
}

// Everything heavy gesture reads on target
const TARGET_SELECT = {
  id: true,
  discordId: true,
  discordUsername: true,
  displayName: true,
  role: true,
  status: true,
  frozenAt: true,
  functions: { select: { jobFunction: { select: { name: true, kind: true } } } },
} as const

/**
 * Load member heavy gesture lands
 * @param {string} id - Account identifier
 * @param {AdminActor} actor - Who is acting
 * @param {boolean} [allowSelf] - The root account may target itself
 * @return {Promise<TargetRow>} - Target
 */

export const loadTarget = async (id: string, actor: AdminActor, allowSelf = false) => {
  const row = await prisma.account.findUnique({ where: { id }, select: TARGET_SELECT })
  if (!row) throw notFound()

  // Neither the root account nor oneself
  if (allowSelf && row.id === actor.id && isRootIdentity(row.discordId)) return row
  if (isRootIdentity(row.discordId)) throw immutable(MEMBER_COPY.rootLocked)
  if (row.id === actor.id) throw forbidden()

  // Responsable reaches only those below
  if (!actor.isAdmin && !BELOW_LEAD_ROLES.includes(row.role)) throw forbidden()

  return row
}

export type TargetRow = Awaited<ReturnType<typeof loadTarget>>
