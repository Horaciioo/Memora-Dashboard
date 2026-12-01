import 'server-only'
import { prisma } from '@/core/lib/db'
import {
  GONE_MEMBER_STATUSES,
  LEADERSHIP_ROLES,
  MemberRoles,
} from '@/utils/constants/access/hierarchy'
import { EventVisibilities } from '@/utils/constants/organisation/calendar'
import type { EventVisibilityName } from '@/utils/constants/organisation/workflow'
import type { Prisma } from '@prisma/client'

/**
 * Columns saying who an entry concerns
 * @typedef {Object} NoticeRow
 * @property {string} id - Entry identifier
 * @property {EventVisibilityName | null} visibility - Stored level
 * @property {string | null} youtuberId - Creator
 * @property {string | null} accountId - Member concerned
 * @property {string | null} audienceTeamId - Team shown to
 * @property {string | null} audienceSessionId - Promotion shown to
 * @property {boolean} audienceLeadsOnly - Leads alone
 * @property {boolean} rollCall - Asks presence
 * @property {{ visibility: EventVisibilityName } | null} template - Model
 */

export interface NoticeRow {
  id: string
  visibility: EventVisibilityName | null
  youtuberId: string | null
  accountId: string | null
  audienceTeamId: string | null
  audienceSessionId: string | null
  audienceLeadsOnly: boolean
  rollCall: boolean
  template: { visibility: EventVisibilityName } | null
}

/**
 * Accounts a team or promotion audience holds
 * @param {NoticeRow} row - Entry
 * @return {Prisma.AccountWhereInput} - Account clause
 */

const teamClause = (row: NoticeRow): Prisma.AccountWhereInput => {
  if (row.audienceTeamId) {
    const seat = { some: { teamId: row.audienceTeamId } }

    return {
      OR: [{ ledTeams: seat }, ...(row.audienceLeadsOnly ? [] : [{ teamMemberships: seat }])],
    }
  }

  const sessionId = row.audienceSessionId ?? ''

  return {
    OR: [
      { academyJuniors: { some: { sessionId } } },
      ...(row.audienceLeadsOnly ? [] : [{ academySeats: { some: { sessionId } } }]),
    ],
  }
}

/**
 * Accounts an audience level reaches
 * @param {NoticeRow} row - Entry
 * @return {Prisma.AccountWhereInput | null} - Account clause or nobody
 */

const levelClause = (row: NoticeRow): Prisma.AccountWhereInput | null => {
  const level = row.visibility ?? row.template?.visibility ?? EventVisibilities.Everyone

  if (level === EventVisibilities.Everyone) return {}
  if (level === EventVisibilities.Responsables) return { role: { in: LEADERSHIP_ROLES } }
  if (level === EventVisibilities.Admins) return { role: MemberRoles.Admin }
  if (level === EventVisibilities.Youtuber) {
    return row.youtuberId ? { youtubers: { some: { id: row.youtuberId } } } : null
  }

  return row.audienceTeamId || row.audienceSessionId ? teamClause(row) : null
}

/**
 * Members to tell about an entry
 * @param {NoticeRow} row - Entry
 * @return {Promise<string[]>} - Convened or concerned accounts
 */

export const noticeRecipients = async (row: NoticeRow): Promise<string[]> => {
  // A roll-call names its people
  if (row.rollCall) {
    const seats = await prisma.eventAttendance.findMany({
      where: { eventId: row.id },
      select: { accountId: true },
    })

    return seats.map((seat) => seat.accountId)
  }

  const level = levelClause(row)
  const named = row.accountId ? [{ id: row.accountId }] : []
  const reached = [...(level ? [level] : []), ...named]
  if (reached.length === 0) return []

  const accounts = await prisma.account.findMany({
    where: {
      // An empty clause means everyone
      ...(level && Object.keys(level).length === 0 ? {} : { OR: reached }),
      status: { notIn: GONE_MEMBER_STATUSES },
      frozenAt: null,
    },
    select: { id: true },
  })

  return accounts.map((account) => account.id)
}
