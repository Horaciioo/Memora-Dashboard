import { AcademyStages, ReviewStatuses } from '@/utils/constants/training/academy'
import type { AcademyStageName, ReviewStatusName } from '@/utils/constants/access/hierarchy'
import { EventPurposes } from '@/utils/constants/organisation/calendar'
import type { EventPurposeName } from '@/utils/constants/organisation/workflow'
import { DAY_MS } from '@/utils/constants/time'

/**
 * Junior as review templates read
 * @typedef {Object} ReviewTemplateJunior
 * @property {AcademyStageName} stage - Stage the junior stands in
 * @property {{ stage: AcademyStageName, status: ReviewStatusName }[]} reviews - Check-ins written
 */

export interface ReviewTemplateJunior {
  stage: AcademyStageName
  reviews: { stage: AcademyStageName; status: ReviewStatusName }[]
}

// Check-ins a referent deposited
const DEPOSITED: ReviewStatusName[] = [ReviewStatuses.Submitted, ReviewStatuses.Validated]

/**
 * Stage final check-in written for
 * @param {AcademyStageName} stage - Stage the junior stands in
 * @return {AcademyStageName} - The third period's
 */

export const finalStageOf = (stage: AcademyStageName): AcademyStageName =>
  stage === AcademyStages.Bonus ? AcademyStages.Bonus : AcademyStages.ReviewFinal

/**
 * Whether check-in was deposited
 * @param {ReviewTemplateJunior} junior - Junior read
 * @param {AcademyStageName} stage - Stage looked for
 * @return {boolean} - Deposited
 */

const isDeposited = (junior: ReviewTemplateJunior, stage: AcademyStageName): boolean =>
  junior.reviews.some((review) => review.stage === stage && DEPOSITED.includes(review.status))

/**
 * Whether check-in template suits junior
 * @param {EventPurposeName} purpose - Template purpose
 * @param {ReviewTemplateJunior} junior - Junior read
 * @return {boolean} - Template open
 */

export const isReviewOpen = (purpose: EventPurposeName, junior: ReviewTemplateJunior): boolean => {
  if (purpose === EventPurposes.ReviewOne) return !isDeposited(junior, AcademyStages.ReviewOne)
  if (purpose !== EventPurposes.ReviewFinal) return true

  // Second check-in waits for first
  return (
    isDeposited(junior, AcademyStages.ReviewOne) && !isDeposited(junior, finalStageOf(junior.stage))
  )
}

// Days before period end check-in declared
export const DECLARED_DAYS_BEFORE = 7

/**
 * Day check-in opens week before end
 * @param {EventPurposeName} purpose - Template purpose
 * @param {{ dueOne: Date | null, dueFinal: Date | null }} junior - End of each period of junior
 * @return {Date | null} - First day
 */

export const reviewOpensAt = (
  purpose: EventPurposeName,
  junior: { dueOne: Date | null; dueFinal: Date | null }
): Date | null => {
  const due = purpose === EventPurposes.ReviewOne ? junior.dueOne : junior.dueFinal

  return due ? new Date(due.getTime() - DECLARED_DAYS_BEFORE * DAY_MS) : null
}

/**
 * Purposes drawn as check-ins
 * @type {EventPurposeName[]}
 */

export const REVIEW_PURPOSES: EventPurposeName[] = [
  EventPurposes.ReviewOne,
  EventPurposes.ReviewFinal,
]
