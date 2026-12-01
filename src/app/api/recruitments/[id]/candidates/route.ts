import { invalidInput } from '@/core/lib/errors'
import { parseFormValues } from '@/core/lib/forms'
import { createProtectedRoute } from '@/core/lib/http/route'
import { signalCandidate } from '@/core/lib/recruitment/candidates/signal'
import { candidateFields, createCandidate } from '@/core/services/recruitment'
import { applyFirstSlot } from '@/core/services/recruitment/interviews/SlotRules'
import { JOURNAL_FILES, recordFileEvent } from '@/core/services/system/files/FileJournal'
import { Permissions } from '@/utils/constants/access/permissions'

export const POST = createProtectedRoute({
  permission: Permissions.RecruitmentCandidateWrite,
  status: 201,
  descriptor: { summary: 'Add a candidate to a session', tags: ['recruitment'] },
  handler: async ({ params, raw, session, scope }) => {
    const parsed = parseFormValues(await candidateFields(), raw, { fillMissing: true })
    if (!parsed.ok) throw invalidInput(parsed.issues)

    const values = await applyFirstSlot(parsed.values, session.id, null)
    const candidate = await createCandidate(params.id, values, await scope())

    await recordFileEvent({
      eventType: 'CandidateAdded',
      file: JOURNAL_FILES.Recruitment,
      fileId: params.id,
      actorId: session.id,
      summary: candidate.name,
    })

    await signalCandidate(candidate.id, params.id)

    return candidate
  },
})
