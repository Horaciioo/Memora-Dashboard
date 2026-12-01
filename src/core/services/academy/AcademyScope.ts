import 'server-only'

import { notFound } from '@/core/lib/errors'
import { Permissions } from '@/utils/constants/access/permissions'
import type { PermissionHelpers, SessionUser } from '@/types/people/auth'
import type { Prisma } from '@prisma/client'

/**
 * Promotions & juniors member sees
 * @typedef {Object} AcademyScope
 * @property {Prisma.AcademySessionWhereInput} session - Promotions in reach
 * @property {Prisma.AcademyJuniorWhereInput} juniors - Juniors in reach inside them
 */

export interface AcademyScope {
  session: Prisma.AcademySessionWhereInput
  juniors: Prisma.AcademyJuniorWhereInput
}

/**
 * Everything member may see
 * @type {AcademyScope}
 */

export const OPEN_SCOPE: AcademyScope = { session: {}, juniors: {} }

/**
 * Sessions & juniors member may see
 * @param {SessionUser} viewer - Signed-in member
 * @param {PermissionHelpers} access - Permission helpers
 * @return {AcademyScope} - Where clauses
 */

export const academyScope = (viewer: SessionUser, access: PermissionHelpers): AcademyScope => {
  // Référents look after everyone
  if (access.isAdmin || access.isResponsable || access.can(Permissions.AcademyReviewWrite)) {
    return OPEN_SCOPE
  }

  // A junior sees themselves
  return {
    session: {
      OR: [
        { functionId: { in: viewer.functionIds } },
        { juniors: { some: { OR: [{ accountId: viewer.id }, { referentId: viewer.id }] } } },
        { referents: { some: { accountId: viewer.id } } },
      ],
    },
    juniors: { OR: [{ accountId: viewer.id }, { referentId: viewer.id }] },
  }
}

/**
 * Guard a junior-scoped read
 * @param {SessionUser} viewer - Signed-in member
 * @param {PermissionHelpers} access - Permission helpers
 * @param {{ accountId: string }} junior - Junior being read
 * @return {void} - Throws when no access applies
 */

export const assertJuniorViewer = (
  viewer: SessionUser,
  access: PermissionHelpers,
  junior: { accountId: string }
): void => {
  if (access.can(Permissions.AcademyRead)) return
  // Self-access junior reaches only own file
  if (access.can(Permissions.AcademySelfRead) && junior.accountId === viewer.id) return

  throw notFound()
}
