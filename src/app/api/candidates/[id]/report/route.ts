import { invalidInput } from '@/core/lib/errors'
import { parseFormValues } from '@/core/lib/forms'
import { createProtectedRoute } from '@/core/lib/http/route'
import { signalCandidate } from '@/core/lib/recruitment/candidates/signal'
import { proseFields, saveReview } from '@/core/services/recruitment'
import { Permissions } from '@/utils/constants/access/permissions'
import { assertFileOpen } from '@/core/services/recruitment/candidates/BanService'

export const PUT = createProtectedRoute({
  permission: Permissions.RecruitmentCandidateWrite,
  descriptor: { summary: 'Write the bilan of a candidate', tags: ['recruitment'] },
  handler: async ({ params, raw, scope, access }) => {
    await assertFileOpen(params.id, access.can(Permissions.RecruitmentManage))
    const parsed = parseFormValues(proseFields('review'), raw, { fillMissing: true })
    if (!parsed.ok) throw invalidInput(parsed.issues)

    const candidate = await saveReview(params.id, parsed.values, await scope())
    await signalCandidate(params.id)

    return candidate
  },
})
