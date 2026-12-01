import { CANDIDATE_COPY } from '@/declarations/recruitment/candidateCopy'
import type { CandidateView } from '@/types/organisation/recruitment'

/**
 * Hide who a candidate is
 * @param {CandidateView} candidate - Candidate card
 * @return {CandidateView} - Card without way to reach person
 */

export const maskForObserver = (candidate: CandidateView): CandidateView => ({
  ...candidate,
  discordId: '',
  comments: [],
  name: candidate.memberName ?? candidate.displayName ?? CANDIDATE_COPY.anonymous,
})
