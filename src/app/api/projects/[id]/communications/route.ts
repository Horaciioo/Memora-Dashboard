import { invalidInput } from '@/core/lib/errors'
import { parseFormValues } from '@/core/lib/forms'
import { createProtectedRoute } from '@/core/lib/http/route'
import {
  addCommunication,
  communicationFields,
  projectTeam,
} from '@/core/services/work/ProjectService'
import { recordEvent } from '@/core/services/system/activity/ActivityService'
import { notify, notifyMentions } from '@/core/services/system/NotificationService'
import { assertProjectVisible, workViewer } from '@/core/services/work/visibility'
import { Permissions } from '@/utils/constants/access/permissions'

export const POST = createProtectedRoute({
  permission: Permissions.CommunicationWrite,
  status: 201,
  descriptor: { summary: 'Write a project announcement', tags: ['projects'] },
  handler: async ({ params, raw, session, access }) => {
    await assertProjectVisible(params.id, workViewer(session, access))

    const parsed = parseFormValues(await communicationFields(), raw, { fillMissing: true })
    if (!parsed.ok) throw invalidInput(parsed.issues)

    const communication = await addCommunication(params.id, session.id, parsed.values)

    await recordEvent({
      eventType: 'CommunicationPublished',
      actorId: session.id,
      targetType: 'project',
      targetId: params.id,
      summary: communication.title,
    })

    await notify({
      kind: 'CommunicationPublished',
      recipients: await projectTeam(params.id),
      actorId: session.id,
      target: 'project',
      targetId: params.id,
      subject: communication.title,
    })

    await notifyMentions(communication.body, {
      actorId: session.id,
      target: 'project',
      targetId: params.id,
      subject: communication.title,
    })

    return communication
  },
})
