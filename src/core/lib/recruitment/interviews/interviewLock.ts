import type { RecruitmentRights } from '@/types/organisation/recruitment'

/**
 * Whether finished interview is closed
 * @param {boolean} isFinished - Verdict was given
 * @param {string[]} recruiterIds - Recruiters who led it
 * @param {Pick<RecruitmentRights, 'manage' | 'viewerId'>} viewer - Who looks
 * @return {boolean} - True when only manager may change
 */

export const isInterviewLocked = (
  isFinished: boolean,
  recruiterIds: string[],
  viewer: Pick<RecruitmentRights, 'manage' | 'viewerId'>
): boolean => isFinished && !viewer.manage && !recruiterIds.includes(viewer.viewerId)
