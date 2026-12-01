import { invalidInput } from '@/core/lib/errors'
import { createProtectedRoute } from '@/core/lib/http/route'
import { signalCandidate } from '@/core/lib/recruitment/candidates/signal'
import { candidateSession, moveCandidate } from '@/core/services/recruitment'
import { recordEvent } from '@/core/services/system/activity/ActivityService'
import { FORM_COPY } from '@/declarations/ui/copy/forms/form'
import { Permissions } from '@/utils/constants/access/permissions'
import { assertFileOpen } from '@/core/services/recruitment/candidates/BanService'

// Where the card was dropped
const OUTCOME_FIELD = 'outcomeId'
const INDEX_FIELD = 'index'

export const PATCH = createProtectedRoute({
  permission: Permissions.RecruitmentCandidateWrite,
  descriptor: { summary: 'Move a candidate into an outcome column', tags: ['recruitment'] },
  handler: async ({ params, raw, session, scope, access }) => {
    await assertFileOpen(params.id, access.can(Permissions.RecruitmentManage))
    const outcomeId = raw[OUTCOME_FIELD]
    if (typeof outcomeId !== 'string' || outcomeId === '') {
      throw invalidInput([{ field: OUTCOME_FIELD, message: FORM_COPY.required }])
    }

    const index = typeof raw[INDEX_FIELD] === 'number' ? raw[INDEX_FIELD] : 0
    const perimeter = await scope()
    const moved = await moveCandidate(params.id, outcomeId, index, perimeter)

    await recordEvent({
      eventType: 'RecruitmentDecided',
      actorId: session.id,
      targetType: 'recruitment',
      targetId: await candidateSession(params.id, perimeter),
      summary: moved.name,
    })

    await signalCandidate(params.id)

    return moved
  },
})
