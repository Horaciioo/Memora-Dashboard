import 'server-only'

import type { Prisma } from '@prisma/client'
import { prisma } from '@/core/lib/db'
import { conflict, notFound } from '@/core/lib/errors'
import { timeBeforeArchive } from '@/core/lib/intelligence/conversation/archive'
import { titleOf } from '@/core/lib/intelligence/conversation/read'
import { CONVERSATION_SETTINGS, HISTORY_COPY } from '@/declarations/intelligence/history'
import type {
  Conversation,
  ConversationSummary,
  StoredTurn,
} from '@/types/organisation/conversation'

const summaryOf = (row: { id: string; title: string; updatedAt: Date }): ConversationSummary => ({
  id: row.id,
  title: row.title,
  updatedAt: row.updatedAt.toISOString(),
  isArchived: timeBeforeArchive(row.updatedAt) === 0,
})

/**
 * Latest conversations of a member
 * @param {string} accountId - Owner
 * @return {Promise<ConversationSummary[]>} - Newest first
 */

export const listConversations = async (accountId: string): Promise<ConversationSummary[]> => {
  const rows = await prisma.intelligenceConversation.findMany({
    where: { accountId },
    select: { id: true, title: true, updatedAt: true },
    orderBy: { updatedAt: 'desc' },
    take: CONVERSATION_SETTINGS.listed,
  })

  return rows.map(summaryOf)
}

/**
 * One conversation of a member
 * @param {string} id - Conversation key
 * @param {string} accountId - Owner
 * @return {Promise<Conversation>} - Lines included
 */

export const readConversation = async (id: string, accountId: string): Promise<Conversation> => {
  const row = await prisma.intelligenceConversation.findFirst({ where: { id, accountId } })
  if (!row) throw notFound(HISTORY_COPY.gone)

  return { ...summaryOf(row), turns: row.turns as unknown as StoredTurn[] }
}

/**
 * Keep the lines of a conversation
 * @param {string} id - Conversation key
 * @param {string} accountId - Owner
 * @param {StoredTurn[]} turns - Lines so far
 * @return {Promise<ConversationSummary>} - Kept record
 */

export const saveConversation = async (
  id: string,
  accountId: string,
  turns: StoredTurn[]
): Promise<ConversationSummary> => {
  const kept = await prisma.intelligenceConversation.findUnique({ where: { id } })
  // Someone else's stays hidden
  if (kept && kept.accountId !== accountId) throw notFound(HISTORY_COPY.gone)
  if (kept && timeBeforeArchive(kept.updatedAt) === 0) throw conflict(HISTORY_COPY.closed)

  const data = { title: titleOf(turns), turns: turns as unknown as Prisma.InputJsonValue }
  const row = await prisma.intelligenceConversation.upsert({
    where: { id },
    create: { id, accountId, ...data },
    update: data,
  })

  return summaryOf(row)
}
