import { RECRUITMENT_SETTINGS } from '@/declarations/configurations/recruitment'
import type { CandidateView } from '@/types/organisation/recruitment'
import { formatDayKey } from '@/utils/format/time/days'
import { MINUTE_MS } from '@/utils/constants/time'

// Where viewer sits on interview
export type MySeat = 'recruiters' | 'observers'

/**
 * Candidates where viewer holds seat
 * @param {CandidateView[]} candidates - Whole session
 * @param {string} viewerId - Member identifier
 * @param {MySeat} seat - Recruiter or observer
 * @return {CandidateView[]} - Their interviews
 */

export const myInterviews = (
  candidates: CandidateView[],
  viewerId: string,
  seat: MySeat
): CandidateView[] =>
  candidates.filter((candidate) => candidate[seat].some((member) => member.id === viewerId))

/**
 * Questionnaire opening window
 * @param {string | null} interviewAt - Slot of the interview
 * @param {number} now - Server milliseconds
 * @param {string | null} verdictAt - When the verdict was given
 * @return {boolean} - Open from lead time to verdict
 */

export const isQuestionnaireOpen = (
  interviewAt: string | null,
  now: number,
  verdictAt: string | null
): boolean =>
  interviewAt !== null &&
  verdictAt === null &&
  now >= new Date(interviewAt).getTime() - RECRUITMENT_SETTINGS.questionnaireLeadMinutes * MINUTE_MS

/**
 * Interviews oldest to latest
 * @param {CandidateView[]} candidates - Interviews to range
 * @return {CandidateView[]} - Oldest first
 */

export const oldestFirst = (candidates: CandidateView[]): CandidateView[] =>
  [...candidates].sort((a, b) => {
    if (a.interviewAt === null || b.interviewAt === null) {
      return Number(a.interviewAt === null) - Number(b.interviewAt === null)
    }

    return a.interviewAt.localeCompare(b.interviewAt)
  })

/**
 * Whether an interview falls today
 * @param {CandidateView[]} candidates - Interviews of the viewer
 * @param {number} now - Server milliseconds
 * @return {boolean} - One interview today
 */

export const hasInterviewToday = (candidates: CandidateView[], now: number): boolean =>
  candidates.some(
    (candidate) =>
      candidate.interviewAt !== null &&
      formatDayKey(candidate.interviewAt) === formatDayKey(new Date(now))
  )

/**
 * Interviews still to come
 * @param {CandidateView[]} candidates - Whole session
 * @param {number} now - Server milliseconds
 * @param {number} limit - Interviews kept
 * @return {CandidateView[]} - Soonest first
 */

export const upcomingInterviews = (
  candidates: CandidateView[],
  now: number,
  limit: number
): CandidateView[] =>
  candidates
    .filter(
      (candidate) =>
        candidate.interviewAt !== null &&
        candidate.verdictAt === null &&
        new Date(candidate.interviewAt).getTime() >= now
    )
    .sort((first, second) =>
      (first.interviewAt as string).localeCompare(second.interviewAt as string)
    )
    .slice(0, limit)
