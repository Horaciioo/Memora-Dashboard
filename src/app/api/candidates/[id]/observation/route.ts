import { createProtectedRoute } from '@/core/lib/http/route'
import { signalCandidate } from '@/core/lib/recruitment/candidates/signal'
import { candidateSession } from '@/core/services/recruitment'
import { recruitmentModeOf } from '@/core/services/recruitment/access'
import { readCandidate } from '@/core/services/recruitment/candidates/CandidateService'
import { maskForObserver } from '@/core/services/recruitment/observers/ObserverMask'
import { setObserving } from '@/core/services/recruitment/observers/ObserverService'
import { Permissions } from '@/utils/constants/access/permissions'

export const PUT = createProtectedRoute({
  descriptor: { summary: 'Sit in on an interview as an observer', tags: ['recruitment'] },
  handler: async ({ params, raw, session, scope, access }) => {
    const joined = raw.joined === true

    // A reader only sits in on the creators of their perimeter
    if (access.can(Permissions.RecruitmentRead)) {
      await candidateSession(params.id, await scope())
    }

    const sessionId = await setObserving(
      params.id,
      session.id,
      joined,
      access.can(Permissions.RecruitmentManage)
    )

    await signalCandidate(params.id, sessionId)

    // The whole card, so the page follows without a reload
    const mode = await recruitmentModeOf(access, session.id, sessionId)
    const candidate = await readCandidate(params.id)

    return mode === 'observe' ? maskForObserver(candidate) : candidate
  },
})
