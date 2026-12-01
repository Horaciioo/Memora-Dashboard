import 'server-only'

import type { Prisma } from '@prisma/client'

import { prisma } from '@/core/lib/db'
import { sanitizePreferences, splitByHome } from '@/core/lib/modview/view/preferences'
import type { AccessScope } from '@/core/services/auth/ScopeService'
import { channelOf } from '@/core/services/lives/modview/ViewerCommentService'
import type { ModPreferences, StoredPreferences } from '@/types/live/preferences'

// Row of the account itself
const ACCOUNT_SCOPE = ''

// Row a live writes to
const scopeOf = async (liveId: string | null, scope: AccessScope): Promise<string> =>
  liveId ? (await channelOf(liveId, scope)).youtuberId : ACCOUNT_SCOPE

/**
 * Preferences of a moderator
 * @param {string} accountId - Moderator
 * @param {string | null} liveId - Live whose channel profile applies
 * @param {AccessScope} scope - Reader perimeter
 * @return {Promise<StoredPreferences>} - Account then channel values
 */

export const readPreferences = async (
  accountId: string,
  liveId: string | null,
  scope: AccessScope
): Promise<StoredPreferences> => {
  const channel = await scopeOf(liveId, scope)
  const rows = await prisma.modViewPreference.findMany({
    where: { accountId },
    select: { scope: true, values: true },
  })
  const valuesOf = (key: string) =>
    sanitizePreferences(rows.find((row) => row.scope === key)?.values)

  return {
    isStored: rows.length > 0,
    values: { ...valuesOf(ACCOUNT_SCOPE), ...valuesOf(channel) },
  }
}

// Merge into one row
const mergeRow = async (
  accountId: string,
  key: string,
  patch: Partial<ModPreferences>
): Promise<Partial<ModPreferences>> => {
  const where = { accountId_scope: { accountId, scope: key } }
  const current = await prisma.modViewPreference.findUnique({ where })
  const values = { ...sanitizePreferences(current?.values), ...patch }
  const json = values as unknown as Prisma.InputJsonObject
  await prisma.modViewPreference.upsert({
    where,
    create: { accountId, scope: key, values: json },
    update: { values: json },
  })

  return values
}

/**
 * Save changed preferences
 * @param {string} accountId - Moderator
 * @param {string | null} liveId - Live whose channel profile receives them
 * @param {AccessScope} scope - Writer perimeter
 * @param {unknown} patch - Untrusted values
 * @return {Promise<Partial<ModPreferences>>} - Values now kept
 */

export const writePreferences = async (
  accountId: string,
  liveId: string | null,
  scope: AccessScope,
  patch: unknown
): Promise<Partial<ModPreferences>> => {
  const key = await scopeOf(liveId, scope)
  const { account, current } = splitByHome(sanitizePreferences(patch), key !== ACCOUNT_SCOPE)
  const hasAccount = Object.keys(account).length > 0
  // Account row holds the shared values
  const shared = hasAccount ? await mergeRow(accountId, ACCOUNT_SCOPE, account) : {}
  if (hasAccount && Object.keys(current).length === 0) return shared

  return { ...shared, ...(await mergeRow(accountId, key, current)) }
}
