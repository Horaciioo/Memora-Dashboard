import 'server-only'
import { prisma } from '@/core/lib/db'
import { invalidInput } from '@/core/lib/errors'
import { wholeDays } from '@/core/lib/calendar/wholeDays'
import { readList, readText } from '@/core/lib/forms/values'
import { functionTeamWhere } from '@/core/services/calendar/attendance'
import type { RosterAudience } from '@/core/services/calendar/attendance'
import { openAnnualSlots } from '@/core/services/calendar/AnnualSlotService'
import { wallToInstant } from '@/utils/format/time/zone'
import { ANNUAL_REVIEW_COPY } from '@/declarations/calendar/copy'
import { FORM_COPY } from '@/declarations/ui/copy'
import type { CalendarEntry } from '@/types/organisation/calendar'
import type { FormValues } from '@/types/content/forms'
import { CalendarKinds, EventVisibilities } from '@/utils/constants/organisation/calendar'
import { MINUTE_MS } from '@/utils/constants/time'
import { toEntryData } from '@/core/services/calendar/CalendarService/entryData'
import { ENTRY_SHAPE, toEntry } from '@/core/services/calendar/CalendarService/reads'

/**
 * Fill blank form with template values
 * @param {ReturnType<typeof toEntryData>} data - Payload read off the form
 * @return {Promise<ReturnType<typeof toEntryData>>} - Payload the template completed
 */

export const applyTemplate = async (data: ReturnType<typeof toEntryData>) => {
  const filled = await fillFromTemplate(data)

  // Whole day midnight to last minute
  return filled.allDay ? { ...filled, ...wholeDays(filled.startsAt, filled.endsAt) } : filled
}

/**
 * Who model always calls roll convenes
 * @param {string | null} templateId - Model of the entry
 * @param {string | null} youtuberId - Creator it is posted for
 * @return {Promise<RosterAudience>} - Convened audience
 */

export const templateAudience = async (
  templateId: string | null,
  youtuberId: string | null
): Promise<RosterAudience> => {
  const template = templateId
    ? await prisma.eventTemplate.findUnique({ where: { id: templateId } })
    : null
  // Interview with responsables convenes them
  if (template?.purpose) return { includeLeadership: true }
  if (!template?.rollCall) return {}

  return {
    includeLeadership: true,
    responsables: template.visibility === EventVisibilities.Responsables && !template.functionName,
    team: template.functionName ? { youtuberId, functionName: template.functionName } : null,
  }
}

/**
 * Fill payload blanks from template
 * @param {ReturnType<typeof toEntryData>} data - Payload read off the form
 * @return {Promise<ReturnType<typeof toEntryData>>} - Payload the template completed
 */

const fillFromTemplate = async (data: ReturnType<typeof toEntryData>) => {
  if (!data.templateId) return data

  const template = await prisma.eventTemplate.findUnique({ where: { id: data.templateId } })
  if (!template) return data

  const allDay = data.allDay || template.allDay

  // Team meeting shown to creator team
  const team =
    template.functionName && data.youtuberId
      ? await prisma.team.findFirst({
          where: functionTeamWhere(data.youtuberId, template.functionName),
          select: { id: true, leads: { select: { accountId: true }, take: 1 } },
        })
      : null
  if (template.functionName && !team) {
    throw invalidInput([{ field: 'youtuberId', message: FORM_COPY.required }])
  }

  return {
    ...data,
    rollCall: data.rollCall || template.rollCall,
    // The template is a pre-designed thing
    kind: template.kind,
    description: data.description ?? template.body,
    visibility: data.visibility ?? template.visibility,
    allDay,
    endsAt:
      data.endsAt ??
      (template.defaultMinutes && !allDay
        ? new Date(data.startsAt.getTime() + template.defaultMinutes * MINUTE_MS)
        : null),
    ...(team && {
      visibility: EventVisibilities.Team,
      audienceTeamId: team.id,
      audienceSessionId: null,
      // Team lead runs when none named
      accountId: data.accountId ?? team.leads[0]?.accountId ?? null,
    }),
  }
}

/**
 * Open annual review slot series
 * @param {string} templateId - Annual reviews model
 * @param {FormValues} values - Parsed body
 * @param {string} ownerId - Responsable opening it
 * @return {Promise<CalendarEntry>} - First slot
 */

export const openSeries = async (
  templateId: string,
  values: FormValues,
  ownerId: string
): Promise<CalendarEntry> => {
  // Days & hours from own fields
  const [firstDay, lastDay] = readList(values, 'slotDays')
  const from = readText(values, 'slotFrom')
  const to = readText(values, 'slotTo')
  const teamId = readText(values, 'slotTeamId')
  if (!teamId) throw invalidInput([{ field: 'slotTeamId', message: FORM_COPY.required }])
  if (!firstDay || !lastDay) {
    throw invalidInput([{ field: 'slotDays', message: FORM_COPY.required }])
  }
  if (!from || !to) throw invalidInput([{ field: 'slotFrom', message: FORM_COPY.required }])

  const opened = await openAnnualSlots(
    {
      templateId,
      teamId,
      startsAt: wallToInstant(`${firstDay.slice(0, 10)}T${from}`),
      endsAt: wallToInstant(`${lastDay.slice(0, 10)}T${to}`),
    },
    ownerId
  )
  const rows = await prisma.calendarEvent.findMany({
    where: { projectId: opened.projectId },
    orderBy: { startsAt: 'asc' },
    include: ENTRY_SHAPE,
  })
  // The period leads
  const ordered = [...rows].sort(
    (left, right) =>
      Number(right.kind === CalendarKinds.Period) - Number(left.kind === CalendarKinds.Period)
  )
  const [first, ...others] = ordered.map((row) => toEntry(row))

  return {
    ...(first as CalendarEntry),
    notice: ANNUAL_REVIEW_COPY.projectCreated,
    siblings: others,
  }
}
