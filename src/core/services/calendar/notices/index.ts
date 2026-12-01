import 'server-only'
import { prisma } from '@/core/lib/db'
import { noticeRecipients } from '@/core/services/calendar/notices/audience'
import { notify } from '@/core/services/system/NotificationService'
import { CalendarKinds } from '@/utils/constants/organisation/calendar'
import type { NotificationKindName } from '@/utils/constants/notifications'

// What a notice reads
const NOTICE_SHAPE = {
  template: { select: { visibility: true, slotMinutes: true } },
  live: { select: { status: true } },
} as const

/**
 * Tell who an entry concerns
 * @param {NotificationKindName} kind - What happened
 * @param {string} id - Entry identifier
 * @param {string} actorId - Who did it
 * @return {Promise<void>} - Told
 */

const tell = async (kind: NotificationKindName, id: string, actorId: string): Promise<void> => {
  const row = await prisma.calendarEvent.findUnique({ where: { id }, include: NOTICE_SHAPE })
  // Zones periods & slots stay quiet
  if (!row || row.kind !== CalendarKinds.Event || row.template?.slotMinutes) return
  // The past needs no word
  if ((row.endsAt ?? row.startsAt) < new Date()) return
  // A called off live tells itself
  if (kind === 'EventCancelled' && row.live) return

  await notify({
    kind,
    recipients: await noticeRecipients(row),
    actorId,
    target: 'calendar',
    // A dropped entry has no page
    targetId: kind === 'EventCancelled' ? null : id,
    subject: row.title,
    once: kind === 'EventMoved',
  })
}

/**
 * Tell an audience about a new entry
 * @param {string} id - Entry identifier
 * @param {string} actorId - Who posted it
 * @return {Promise<void>} - Told
 */

export const tellPosted = (id: string, actorId: string): Promise<void> =>
  tell('EventPosted', id, actorId)

/**
 * Tell an audience the start moved
 * @param {string} id - Entry identifier
 * @param {string} actorId - Who moved it
 * @return {Promise<void>} - Told
 */

export const tellMoved = (id: string, actorId: string): Promise<void> =>
  tell('EventMoved', id, actorId)

/**
 * Tell an audience before an entry goes
 * @param {string[]} ids - Entry identifiers
 * @param {string} actorId - Who drops them
 * @return {Promise<void>} - Told
 */

export const tellCancelled = async (ids: string[], actorId: string): Promise<void> => {
  for (const id of ids) await tell('EventCancelled', id, actorId)
}
