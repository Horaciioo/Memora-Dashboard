import { apiPatch } from '@/core/lib/api/client'
import { API_ROUTES } from '@/core/lib/api/routes'
import { currentOf, onward, settled, type TalkOf } from '@/core/lib/assistant/scenarios/todo/shared'
import { failure } from '@/core/lib/assistant/scenarios/failure'
import { TODO_TALK_COPY as COPY } from '@/declarations/assistant/scenarios/todo'
import type { ScenarioContext, ScenarioMove, ScenarioStep } from '@/types/organisation/scenario'
import { AbsenceStatuses } from '@/utils/constants/organisation/workflow'

// Settles the request, the note joined when written
const settle = async (
  { data, refresh }: ScenarioContext,
  reviewNote: string
): Promise<ScenarioMove> => {
  const absence = currentOf(data) as TalkOf<'absence'>
  const isApproved = data.decision === 'yes'

  try {
    await apiPatch(API_ROUTES.absence(absence.id), {
      status: isApproved ? AbsenceStatuses.Approved : AbsenceStatuses.Refused,
      reviewNote,
    })
    refresh()

    return settled(data, [isApproved ? COPY.approved : COPY.refused])
  } catch (error) {
    return onward(data, failure(error).say)
  }
}

/**
 * Keeps the decision, then offers a word with it
 * @return {Promise<ScenarioMove>} - The question
 */

export const answerAbsence: ScenarioStep = async (_context, answer) => ({
  say: [COPY.noteAsk],
  data: { decision: answer?.value ?? '' },
  ask: {
    kind: 'choices',
    choices: [
      { value: 'none', label: COPY.noteNone },
      { value: 'add', label: COPY.noteAdd },
    ],
  },
  next: 'note',
})

/**
 * Settles right away, or waits for the words
 * @return {Promise<ScenarioMove>} - Confirmation or the text asked
 */

export const note: ScenarioStep = async (context, answer) =>
  answer?.value === 'add'
    ? { say: [COPY.noteWrite], ask: { kind: 'text' }, next: 'review' }
    : settle(context, '')

/**
 * Settles with the words written
 * @return {Promise<ScenarioMove>} - Confirmation
 */

export const review: ScenarioStep = async (context, answer) => settle(context, answer?.value ?? '')
