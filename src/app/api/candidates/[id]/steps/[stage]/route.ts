import { createProtectedRoute } from '@/core/lib/http/route'
import { signalCandidate } from '@/core/lib/recruitment/candidates/signal'
import { markStage } from '@/core/services/recruitment/interviews/InterviewService'
import { Permissions } from '@/utils/constants/access/permissions'
import { assertFileOpen } from '@/core/services/recruitment/candidates/BanService'

export const PUT = createProtectedRoute({
  permission: Permissions.RecruitmentCandidateWrite,
  descriptor: { summary: 'Put a candidate on a moment of their timeline', tags: ['recruitment'] },
  handler: async ({ params, scope, access }) => {
    await assertFileOpen(params.id, access.can(Permissions.RecruitmentManage))
    const marks = await markStage(params.id, params.stage, await scope())
    await signalCandidate(params.id)

    return { marks }
  },
})
