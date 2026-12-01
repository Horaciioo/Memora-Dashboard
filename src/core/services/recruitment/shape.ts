import 'server-only'

import { decryptField } from '@/core/lib/crypto'
import { prisma } from '@/core/lib/db'
import { invalidInput, nameTaken } from '@/core/lib/errors'
import { RECRUITMENT_COPY } from '@/declarations/recruitment/copy'
import type { CommentView } from '@/types/content/comments'
import type {
  AnswerState,
  CandidateView,
  RecruitmentRef,
  RecruitmentStepView,
  RecruitmentSummary,
} from '@/types/organisation/recruitment'
import { sessionTitle } from '@/utils/format/domains/academy'
import type { RecruitmentOwnerName } from '@/utils/constants/organisation/recruitment'
import { PART_BANNER_SLOTS } from '@/declarations/reference/design'

/**
 * Reject duplicate session or candidate
 * @param {unknown} error - Caught value
 * @return {never} - Always throws
 */

export const rethrow = (error: unknown): never => {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    if ((error as { code: unknown }).code === 'P2002') throw nameTaken()
  }

  throw error
}

/**
 * Reject candidate with held identifier
 * @param {unknown} error - Caught value
 * @return {never} - Always throws
 */

export const rethrowCandidate = (error: unknown): never => {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    if ((error as { code: unknown }).code === 'P2002') {
      throw invalidInput([{ field: 'discordId', message: RECRUITMENT_COPY.duplicateCandidate }])
    }
  }

  throw error
}

/**
 * Map reference row to session header
 * @param {{ id: string, name: string, accent: string | null, avatarUrl?: string | null }} row - Reference row
 * @return {RecruitmentRef} - Named row
 */

export const toRef = (row: {
  id: string
  name: string
  accent: string | null
  avatarUrl?: string | null
  icon?: string | null
}): RecruitmentRef => ({
  id: row.id,
  label: row.name,
  accent: row.accent,
  image: row.avatarUrl ?? null,
  icon: row.icon ?? null,
})

// Relations every session summary reads
export const SUMMARY_INCLUDE = {
  youtuber: {
    include: {
      banners: {
        where: { slot: { in: Object.values(PART_BANNER_SLOTS) } },
        select: { url: true, slot: true },
      },
    },
  },
  jobFunction: true,
  academySession: { include: { jobFunction: true } },
  responsables: { include: { account: true } },
  recruiters: { include: { account: true } },
  observers: true,
  _count: { select: { candidates: true } },
} as const

/**
 * Session row as list renders
 * @typedef {Object} SummaryRow
 */

export type SummaryRow = Awaited<
  ReturnType<typeof prisma.recruitmentSession.findMany<{ include: typeof SUMMARY_INCLUDE }>>
>[number]

/**
 * Reference to a member
 * @param {{ id: string; displayName: string; avatarUrl: string | null }} account - Member row
 * @return {RecruitmentRef} - Reference
 */

export const toPersonRef = (account: {
  id: string
  displayName: string
  avatarUrl: string | null
}): RecruitmentRef => ({
  id: account.id,
  label: account.displayName,
  accent: null,
  image: account.avatarUrl,
})

/**
 * Map session row to summary
 * @param {SummaryRow} row - Session row
 * @param {Map<string, number>} numbers - Promotion ranks
 * @param {number} interviewedCount - Applicants who attended
 * @return {RecruitmentSummary} - Session header
 */

export const toSummary = (
  row: SummaryRow,
  numbers: Map<string, number>,
  interviewedCount: number
): RecruitmentSummary => {
  const responsables = row.responsables.map(({ account }) => toPersonRef(account))
  // Archives deleted leave every list
  const recruiters = row.recruiters
    .filter((seat) => seat.forgottenAt === null)
    .map(({ account }) => toPersonRef(account))

  return {
    id: row.id,
    name: row.name,
    status: row.status,
    summary: row.summary,
    youtuber: toRef(row.youtuber),
    jobFunction: toRef(row.jobFunction),
    responsables,
    platform: row.platform,
    academySessionId: row.academySessionId,
    promotionTitle: row.academySession
      ? sessionTitle({
          function: { name: row.academySession.jobFunction.name },
          number: numbers.get(row.academySession.id) ?? 1,
        })
      : null,
    youtuberBanner: row.youtuber.bannerUrl,
    youtuberPartBanners: Object.fromEntries(
      row.youtuber.banners.flatMap(({ slot, url }) => (slot ? [[slot, url]] : []))
    ),
    youtuberLogo: row.youtuber.logoUrl,
    announcement: row.announcement,
    opensAt: row.opensAt?.toISOString() ?? null,
    closesAt: row.closesAt?.toISOString() ?? null,
    candidateCount: row._count.candidates,
    interviewedCount,
    values: {
      youtuberId: row.youtuberId,
      functionId: row.functionId,
      status: row.status,
      summary: row.summary,
      period: row.opensAt
        ? [row.opensAt.toISOString(), (row.closesAt ?? row.opensAt).toISOString()]
        : null,
      responsableIds: responsables.map((seat) => seat.id),
      recruiterIds: recruiters.map((seat) => seat.id),
      observerIds: row.observers
        .filter((seat) => seat.forgottenAt === null)
        .map((seat) => seat.accountId),
    },
  }
}

/**
 * Map candidate row to board shape
 * @param {object} row - Candidate row with its relations
 * @param {Map<string, { id: string, displayName: string }>} members - Moderators by Discord identifier
 * @param {Map<string, string>} portraits - Discord portraits by identifier
 * @param {ReadonlyMap<string, string>} [hidden] - Unidentified label of deleted archives
 * @return {CandidateView} - Candidate card
 */

export const toCandidate = (
  row: {
    id: string
    discordId: string
    displayName: string | null
    formId: string | null
    interviewAt: Date | null
    attended: boolean
    formal: boolean
    interviewStartedAt: Date | null
    interviewEndedAt: Date | null
    verdictAt: Date | null
    outcomeId: string | null
    review: string
    stageMarks: unknown
    position: number
    recruiters: { account: { id: string; displayName: string; avatarUrl: string | null } }[]
    observers: { account: { id: string; displayName: string; avatarUrl: string | null } }[]
    comments: {
      id: string
      body: string
      createdAt: Date
      questionKey: string | null
      pinnedAt: Date | null
      author: { id: string; displayName: string; avatarUrl: string | null } | null
    }[]
    answers: {
      questionKey: string
      branch: string | null
      appreciation: AnswerState['appreciation']
      skipped: boolean
    }[]
  },
  members: Map<string, { id: string; displayName: string }>,
  portraits: Map<string, string>,
  hidden: ReadonlyMap<string, string> = new Map()
): CandidateView => {
  const member = members.get(row.discordId) ?? null

  // Deleted archives lose name everywhere
  const person = (account: { id: string; displayName: string; avatarUrl: string | null }) =>
    hidden.has(account.id)
      ? { id: '', label: hidden.get(account.id) as string, accent: null, image: null }
      : toPersonRef(account)

  const comments: CommentView[] = row.comments.map((comment) => ({
    id: comment.id,
    authorName: comment.author
      ? (hidden.get(comment.author.id) ?? comment.author.displayName)
      : null,
    authorAvatar:
      comment.author && !hidden.has(comment.author.id) ? comment.author.avatarUrl : null,
    body: decryptField(comment.body) ?? '',
    createdAt: comment.createdAt.toISOString(),
    questionKey: comment.questionKey,
    pinned: comment.pinnedAt !== null,
  }))

  return {
    id: row.id,
    discordId: row.discordId,
    displayName: row.displayName,
    // The member file wins
    name: member?.displayName ?? row.displayName ?? row.discordId,
    formId: row.formId,
    recruiters: row.recruiters.map(({ account }) => person(account)),
    observers: row.observers.map(({ account }) => person(account)),
    interviewAt: row.interviewAt?.toISOString() ?? null,
    attended: row.attended,
    formal: row.formal,
    interviewStartedAt: row.interviewStartedAt?.toISOString() ?? null,
    interviewEndedAt: row.interviewEndedAt?.toISOString() ?? null,
    verdictAt: row.verdictAt?.toISOString() ?? null,
    outcomeId: row.outcomeId,
    review: row.review,
    position: row.position,
    memberId: member?.id ?? null,
    memberName: member?.displayName ?? null,
    avatarUrl: portraits.get(row.discordId) ?? null,
    stageMarks: row.stageMarks as Record<string, boolean>,
    comments,
    answers: Object.fromEntries(
      row.answers.map((answer) => [
        answer.questionKey,
        {
          branch: answer.branch,
          appreciation: answer.appreciation,
          skipped: answer.skipped,
        },
      ])
    ),
  }
}

// Relations every candidate read carries
export const CANDIDATE_INCLUDE = {
  recruiters: { include: { account: true } },
  observers: { include: { account: true } },
  comments: { orderBy: { createdAt: 'desc' }, include: { author: true } },
  answers: true,
} as const

/**
 * Map step row to timeline shape
 * @param {object} row - Step row
 * @return {RecruitmentStepView} - Timeline moment
 */

export const toStep = (row: {
  id: string
  title: string
  notes: string | null
  owner: RecruitmentOwnerName
  offset: number
  scheduledAt: Date | null
  doneAt: Date | null
  required: boolean
  emitsInvite: boolean
  position: number
}): RecruitmentStepView => ({
  id: row.id,
  title: row.title,
  notes: row.notes,
  owner: row.owner,
  offset: row.offset,
  scheduledAt: row.scheduledAt?.toISOString() ?? null,
  doneAt: row.doneAt?.toISOString() ?? null,
  required: row.required,
  emitsInvite: row.emitsInvite,
  position: row.position,
})
