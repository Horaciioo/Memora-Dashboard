import { invalidInput } from '@/core/lib/errors'
import { parseFormValues } from '@/core/lib/forms'
import { createProtectedRoute } from '@/core/lib/http/route'
import { createMeeting, listMeetings, meetingFields } from '@/core/services/work/MeetingService'
import { recordEvent } from '@/core/services/system/activity/ActivityService'
import { notify } from '@/core/services/system/NotificationService'
import { workViewer } from '@/core/services/work/visibility'
import { Permissions } from '@/utils/constants/access/permissions'

export const GET = createProtectedRoute({
  permission: Permissions.MeetingRead,
  descriptor: { summary: 'List meetings', tags: ['meetings'] },
  handler: async ({ scope, session, access }) =>
    listMeetings(await scope(), workViewer(session, access)),
})

export const POST = createProtectedRoute({
  permission: Permissions.MeetingCreate,
  status: 201,
  descriptor: { summary: 'Plan a meeting', tags: ['meetings'] },
  handler: async ({ raw, session, scope, access }) => {
    const fields = await meetingFields(await scope(), workViewer(session, access))
    const parsed = parseFormValues(fields, raw, { fillMissing: true })
    if (!parsed.ok) throw invalidInput(parsed.issues)

    const meeting = await createMeeting(parsed.values, await scope(), session.id)

    await recordEvent({
      eventType: 'MeetingScheduled',
      actorId: session.id,
      targetType: 'meeting',
      targetId: meeting.id,
      summary: meeting.title,
    })

    await notify({
      kind: 'MeetingInvited',
      recipients: [...meeting.leads, ...meeting.assistants, ...meeting.participants].map(
        (person) => person.id
      ),
      actorId: session.id,
      target: 'meeting',
      targetId: meeting.id,
      subject: meeting.title,
    })

    return meeting
  },
})
