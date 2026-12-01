import 'server-only'

import { prisma } from '@/core/lib/db'
import { forbidden, invalidInput, notFound } from '@/core/lib/errors'
import { readCheck } from '@/core/services/identity/IdentityCheckService'
import { notify } from '@/core/services/system/NotificationService'
import { AUTH_SETTINGS, FORM_SETTINGS } from '@/declarations/configurations/settings'
import { IDENTITY_COPY } from '@/declarations/onboarding/welcome'
import { MemberRoles, MemberStatuses } from '@/utils/constants/access/hierarchy'
import { IdentityCheckStatuses } from '@/utils/constants/access/identity'

// Separates pseudonyms typed in turn
const NAME_SEPARATOR = ' / '

/**
 * Pseudonym application targets
 * @param {string[]} names - Pseudonyms typed
 * @return {Promise<{ id: string, sessionId: string }[]>} - Accepted
 */

const matchCandidates = async (names: string[]): Promise<{ id: string; sessionId: string }[]> =>
  prisma.recruitmentCandidate.findMany({
    where: {
      outcome: { admits: true },
      OR: names.map((name) => ({ displayName: { equals: name, mode: 'insensitive' as const } })),
      NOT: { admission: { confirmedAt: { not: null } } },
    },
    select: { id: true, sessionId: true },
    take: 2,
  })

/**
 * Members to hear identifier fix
 * @param {string | null} sessionId - Recruitment session the application belongs to
 * @return {Promise<string[]>} - Recipients
 */

const responsablesOf = async (sessionId: string | null): Promise<string[]> => {
  // Only campaigns opening accounts
  const sessions = sessionId
    ? [sessionId]
    : (
        await prisma.recruitmentSession.findMany({
          where: { accountsActivatedAt: { not: null } },
          select: { id: true },
        })
      ).map((row) => row.id)

  const rows = await prisma.recruitmentResponsable.findMany({
    where: { sessionId: { in: sessions } },
    select: { accountId: true },
  })
  if (rows.length > 0) return [...new Set(rows.map((row) => row.accountId))]

  // Nobody carries the campaign
  const admins = await prisma.account.findMany({
    where: { role: MemberRoles.Admin, status: MemberStatuses.Active, frozenAt: null },
    select: { id: true },
  })

  return admins.map((row) => row.id)
}

/**
 * Hand the case to the responsables
 * @param {string} id - Check identifier
 * @param {string[]} names - Pseudonyms typed
 * @return {Promise<void>} - Escalated
 */

const escalate = async (id: string, names: string[]): Promise<void> => {
  const matches = await matchCandidates(names)
  // Pseudonym applications go responsable
  const candidate = matches.length === 1 ? matches[0] : null

  await prisma.identityCheck.update({
    where: { id },
    data: {
      status: IdentityCheckStatuses.Escalated,
      candidateId: candidate?.id ?? null,
    },
  })

  await notify({
    kind: 'IdentityAlert',
    recipients: await responsablesOf(candidate?.sessionId ?? null),
    target: 'identity',
    targetId: id,
    subject: names.at(-1) ?? IDENTITY_COPY.unnamed,
  })
}

/**
 * Take pseudonym typed when not theirs
 * @param {string} id - Check identifier
 * @param {string} typed - Pseudonym
 * @return {Promise<'retry' | 'escalated'>} - Asked again
 */

export const submitPseudo = async (id: string, typed: string): Promise<'retry' | 'escalated'> => {
  const name = typed.trim().slice(0, FORM_SETTINGS.shortTextMaxLength)
  if (!name) throw invalidInput([{ field: 'name', message: IDENTITY_COPY.nameRequired }])

  const check = await readCheck(id)
  if (!check) throw notFound()
  if (check.status === IdentityCheckStatuses.Escalated) return 'escalated'
  if (check.status !== IdentityCheckStatuses.Open) throw forbidden()

  const row = await prisma.identityCheck.findUniqueOrThrow({
    where: { id },
    select: { typedName: true },
  })
  const names = [...(row.typedName ? row.typedName.split(NAME_SEPARATOR) : []), name]
  const attempts = check.attempts + 1

  await prisma.identityCheck.update({
    where: { id },
    data: { attempts, typedName: names.join(NAME_SEPARATOR) },
  })

  // Same answer not asked forever
  if (attempts < AUTH_SETTINGS.identityAttempts) return 'retry'

  await escalate(id, names)

  return 'escalated'
}
