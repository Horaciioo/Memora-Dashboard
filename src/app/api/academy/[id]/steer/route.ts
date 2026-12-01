import { forbidden, invalidInput } from '@/core/lib/errors'
import { createProtectedRoute } from '@/core/lib/http/route'
import { academyScope } from '@/core/services/academy/AcademyScope'
import { STEER_GESTURES } from '@/core/services/academy/parkour/steerGestures'
import { JOURNAL_FILES, recordFileEvent } from '@/core/services/system/files/FileJournal'
import { FORM_COPY } from '@/declarations/ui/copy/forms/form'
import { Permissions } from '@/utils/constants/access/permissions'

export const POST = createProtectedRoute({
  permission: Permissions.AcademyManage,
  descriptor: { summary: 'Steer a whole PIM promotion from the admin tab', tags: ['academy'] },
  handler: async ({ params, raw, session, access }) => {
    if (!access.isResponsable) throw forbidden()

    const gesture = typeof raw.action === 'string' ? STEER_GESTURES[raw.action] : undefined
    if (!gesture) throw invalidInput([{ field: 'action', message: FORM_COPY.notAnOption }])

    const count = await gesture.run(params.id, academyScope(session, access), session.id)
    await recordFileEvent({
      eventType: 'AcademyAdvanced',
      file: JOURNAL_FILES.Academy,
      fileId: params.id,
      actorId: session.id,
      summary: gesture.summary,
    })

    return { id: params.id, count }
  },
})
