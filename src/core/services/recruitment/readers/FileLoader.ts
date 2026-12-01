import 'server-only'

import { commentFields } from '@/core/lib/forms/commentFields'

import { bannedIdentifiers } from '@/core/services/recruitment/candidates/BanService'
import { isObserver } from '@/core/services/recruitment/observers/ObserverReader'
import { maskForObserver } from '@/core/services/recruitment/observers/ObserverMask'
import {
  candidateFields,
  proseFields,
  readSession,
  sessionFields,
  stepFields,
} from '@/core/services/recruitment'
import { readRecordTreeActivity } from '@/core/services/system/activity/ActivityService'
import type { ActivityEntry } from '@/core/services/system/activity/ActivityService'
import { JOURNAL_FILES } from '@/core/services/system/files/FileJournal'
import type { RecruitmentGuard } from '@/core/wrappers/requireRecruitment'
import type {
  RecruitmentDetail,
  RecruitmentFields,
  RecruitmentRights,
} from '@/types/organisation/recruitment'
import { LEADERSHIP_ROLES } from '@/utils/constants/access/hierarchy'
import { Permissions } from '@/utils/constants/access/permissions'

/**
 * Recruitment file as page renders
 * @typedef {Object} LoadedRecruitment
 * @property {RecruitmentDetail} detail - Session in full
 * @property {RecruitmentFields} fields - Declarations of the forms
 * @property {RecruitmentRights} can - What the viewer may do
 * @property {ActivityEntry[]} activity - Journal entries
 * @property {string} serverTime - Server clock at load
 */

export interface LoadedRecruitment {
  detail: RecruitmentDetail
  fields: RecruitmentFields
  can: RecruitmentRights
  activity: ActivityEntry[]
  serverTime: string
}

/**
 * Load recruitment file with rights
 * @param {string} id - Session identifier
 * @param {RecruitmentGuard} guard - Guarded viewer
 * @return {Promise<LoadedRecruitment | null>} - File
 */

export const loadRecruitment = async (
  id: string,
  { session, access, perimeter, observing }: RecruitmentGuard
): Promise<LoadedRecruitment | null> => {
  const read = await readSession(id, perimeter).catch(() => null)
  if (!read) return null

  // Observer never reaches candidate
  const detail = observing
    ? { ...read, comments: [], participants: [], candidates: read.candidates.map(maskForObserver) }
    : read

  // Observer never writes or reads journal
  const allowed = (permission: Parameters<typeof access.can>[0]) =>
    !observing && access.can(permission)
  // Responsables & above only
  const canReadLogs =
    allowed(Permissions.WorkLogRead) && (session.isRoot || LEADERSHIP_ROLES.includes(session.role))

  const seated = await isObserver(id, session.id)

  // Anyone already seated stays valid & shown
  const keptObservers = [
    ...(detail.summary.values.observerIds as string[]),
    ...detail.candidates.flatMap((candidate) => candidate.observers.map((seat) => seat.id)),
  ]

  const [candidate, step, sessionForm, activity] = await Promise.all([
    candidateFields(String(detail.summary.values.youtuberId), keptObservers, id),
    stepFields(),
    sessionFields(perimeter, String(detail.summary.values.youtuberId), keptObservers, {
      recruiters: detail.summary.values.recruiterIds as string[],
      responsables: detail.summary.values.responsableIds as string[],
    }),
    canReadLogs
      ? readRecordTreeActivity(
          JOURNAL_FILES.Recruitment,
          id,
          JOURNAL_FILES.Candidate,
          detail.candidates.map((candidate) => candidate.id)
        )
      : Promise.resolve([]),
  ])

  return {
    // Managers read every barred identifier
    detail: allowed(Permissions.RecruitmentManage)
      ? { ...detail, bannedIds: await bannedIdentifiers() }
      : allowed(Permissions.RecruitmentCandidateWrite)
        ? {
            ...detail,
            bannedIds: (await bannedIdentifiers()).filter((discordId) =>
              detail.candidates.some((candidate) => candidate.discordId === discordId)
            ),
          }
        : detail,
    activity,
    serverTime: new Date().toISOString(),
    fields: {
      session: sessionForm,
      candidate,
      step,
      comment: commentFields(),
      review: proseFields('review'),
      instruction: proseFields('instructions'),
    },
    can: {
      manage: allowed(Permissions.RecruitmentManage),
      writeCandidates: allowed(Permissions.RecruitmentCandidateWrite),
      writeInstructions: allowed(Permissions.RecruitmentInstructionWrite),
      manageLinks: allowed(Permissions.IntegrationManage),
      readLogs: canReadLogs,
      observing,
      canObserve:
        observing ||
        access.can(Permissions.RecruitmentObserve) ||
        access.can(Permissions.RecruitmentRead) ||
        seated,
      isObserver: seated,
      viewerId: session.id,
    },
  }
}
