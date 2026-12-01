import { RECRUITMENT_SETTINGS } from '@/declarations/configurations/recruitment'

/**
 * Whether judged candidate bilan is due
 * @param {{ review: string, verdictAt: Date | string | null }} candidate - Written bilan & verdict
 * @return {boolean} - True once judged below threshold
 */

export const isReviewMissing = (candidate: {
  review: string
  verdictAt: Date | string | null
}): boolean =>
  candidate.verdictAt !== null &&
  candidate.review.replace(/\s/g, '').length < RECRUITMENT_SETTINGS.reviewMinCharacters
