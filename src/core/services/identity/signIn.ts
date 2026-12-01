import 'server-only'

import { cookies } from 'next/headers'

import type { Account } from '@prisma/client'

import { IDENTITY_CHECK_COOKIE } from '@/core/lib/auth/identityTicket'
import { prisma } from '@/core/lib/db'
import { syncAdmission } from '@/core/services/academy/AdmissionService'
import type { DiscordIdentity } from '@/core/services/auth/DiscordService'
import { openCheck } from '@/core/services/identity/IdentityCheckService'
import { findPendingSeat } from '@/core/services/identity/seats'
import { AUTH_SETTINGS } from '@/declarations/configurations/settings'
import { ROUTES } from '@/declarations/navigation'
import { HOUR_SECONDS } from '@/utils/constants/time'

/**
 * Open file of accepted identity
 * @param {string} discordId - Discord identifier
 * @return {Promise<string | null>} - Account identifier
 */

const admitAccepted = async (discordId: string): Promise<string | null> => {
  const candidate = await prisma.recruitmentCandidate.findFirst({
    where: {
      discordId,
      outcome: { admits: true },
      session: { academySessionId: { not: null } },
      admission: null,
    },
    orderBy: { createdAt: 'desc' },
    select: { id: true },
  })
  if (!candidate) return null

  // The acceptance already stands
  await syncAdmission(candidate.id, true)
  const account = await prisma.account.findUnique({ where: { discordId }, select: { id: true } })

  return account?.id ?? null
}

/**
 * Open check before identity verified
 * @param {DiscordIdentity} identity - Identity returned by Discord
 * @param {Account | null} account - Account behind it
 * @return {Promise<string | null>} - Check identifier
 */

export const checkIdentity = async (
  identity: DiscordIdentity,
  account: Account | null
): Promise<string | null> => {
  // Accepted candidate confirms identity first
  if (account) {
    return (await findPendingSeat(account.id)) ? openCheck(identity, account.id) : null
  }

  // Accepted candidate known before accounts open
  const acceptedId = await admitAccepted(identity.id)
  if (acceptedId) return openCheck(identity, acceptedId)

  // Stranger heard while campaign opened
  const campaigns = await prisma.recruitmentSession.count({
    where: { accountsActivatedAt: { not: null } },
  })

  return campaigns > 0 ? openCheck(identity, null) : null
}

/**
 * Keep check in cookie with welcome
 * @param {string} checkId - Check identifier
 * @return {Promise<string>} - Welcome path
 */

export const holdCheck = async (checkId: string): Promise<string> => {
  const cookieStore = await cookies()

  cookieStore.set(IDENTITY_CHECK_COOKIE, checkId, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: ROUTES.home,
    maxAge: AUTH_SETTINGS.identityCheckHours * HOUR_SECONDS,
  })

  return ROUTES.welcome
}
