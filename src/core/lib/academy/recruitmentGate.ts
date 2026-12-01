import { AcademySessionStatuses } from '@/utils/constants/training/academy'
import type { AcademySessionStatusName } from '@/utils/constants/access/hierarchy'
import { FINISHED_RECRUITMENT_STATUSES } from '@/utils/constants/organisation/recruitment'
import type { RecruitmentStatusName } from '@/utils/constants/organisation/recruitment'

// States promotion may still launch from
const LAUNCHABLE_STATUSES: AcademySessionStatusName[] = [
  AcademySessionStatuses.Draft,
  AcademySessionStatuses.Open,
]

/**
 * Whether promotion waits for recruitment
 * @param {AcademySessionStatusName} status - Promotion status
 * @param {RecruitmentStatusName | null} recruitmentStatus - Status of the campaign feeding it
 * @return {boolean} - Waiting on the campaign
 */

export const isAwaitingRecruitment = (
  status: AcademySessionStatusName,
  recruitmentStatus: RecruitmentStatusName | null
): boolean =>
  LAUNCHABLE_STATUSES.includes(status) &&
  recruitmentStatus !== null &&
  !FINISHED_RECRUITMENT_STATUSES.includes(recruitmentStatus)
