import type { TimelineState } from '@/components/structures/data/timelines/Timeline'
import type { RecruitmentStepView } from '@/types/organisation/recruitment'
import { isOverdue } from '@/utils/format/time/dates'

// Order of step lists read
export const STEP_ORDER = [{ offset: 'asc' }, { position: 'asc' }] as const

/**
 * Whether step may change state
 * @param {{ id: string; doneAt: string | Date | null }[]} steps - Timeline in order
 * @param {string} id - Step moved
 * @param {boolean} done - Wanted state
 * @return {boolean} - True when the sequence stays unbroken
 */

export const canMoveStep = (
  steps: { id: string; doneAt: string | Date | null }[],
  id: string,
  done: boolean
): boolean => {
  const index = steps.findIndex((step) => step.id === id)
  if (index < 0) return false

  return done
    ? steps.slice(0, index).every((step) => step.doneAt)
    : steps.slice(index + 1).every((step) => !step.doneAt)
}

/**
 * Where a session step stands
 * @param {RecruitmentStepView} step - Timeline moment
 * @param {string | undefined} nextId - First step not yet cleared
 * @return {TimelineState} - Done
 */

export const stepState = (step: RecruitmentStepView, nextId: string | undefined): TimelineState => {
  if (step.doneAt) return 'done'
  if (isOverdue(step.scheduledAt)) return 'late'

  return step.id === nextId ? 'current' : 'upcoming'
}
