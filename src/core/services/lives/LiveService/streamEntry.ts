import 'server-only'
import { prisma } from '@/core/lib/db'
import { CalendarKinds, EventVisibilities } from '@/utils/constants/organisation/calendar'

/**
 * Calendar entry a running stream is filed under, its roll-call always asked
 * @param {Object} input - Stream entry
 * @param {string} input.title - Stream title
 * @param {string | null} input.templateId - Live model
 * @param {string} input.youtuberId - Creator
 * @param {Date} input.startsAt - Start moment
 * @param {string | null} input.plannedEntryId - Entry already planned
 * @return {Promise<{ id: string }>} - Entry
 */

export const fileStreamEntry = async ({
  title,
  templateId,
  youtuberId,
  startsAt,
  plannedEntryId,
}: {
  title: string
  templateId: string | null
  youtuberId: string
  startsAt: Date
  plannedEntryId: string | null
}): Promise<{ id: string }> => {
  if (plannedEntryId) {
    return prisma.calendarEvent.update({
      where: { id: plannedEntryId },
      data: { title, rollCall: true },
    })
  }

  const template = templateId
    ? await prisma.eventTemplate.findUnique({ where: { id: templateId } })
    : null

  return prisma.calendarEvent.create({
    data: {
      title,
      templateId,
      youtuberId,
      startsAt,
      kind: template?.kind ?? CalendarKinds.Event,
      description: template?.body ?? null,
      visibility: EventVisibilities.Youtuber,
      rollCall: true,
    },
  })
}
