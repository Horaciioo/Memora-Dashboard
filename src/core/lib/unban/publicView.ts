import { decryptField } from '@/core/lib/crypto'
import { answerText, readAnswers } from '@/core/lib/unban/answers'
import { UNBAN_STATUS_REGISTRY } from '@/declarations/unban/registries'
import type { PublicRequestView } from '@/types/live/unban'
import type { UnbanStatusName } from '@/utils/constants/live/unban'

/**
 * Columns of request public view reads
 * @typedef {Object} PublicRequestSource
 */

export interface PublicRequestSource {
  reference: string
  status: UnbanStatusName
  submittedAt: Date
  statusChangedAt: Date
  decidedAt: Date | null
  reviewNote: string | null
  answers: string
}

/**
 * Request projection for requester
 * @param {PublicRequestSource} request - Stored request
 * @param {string} youtuberName - Creator it was filed with
 * @return {PublicRequestView} - What the requester may read
 */

export const toPublicView = (
  request: PublicRequestSource,
  youtuberName: string
): PublicRequestView => ({
  reference: request.reference,
  status: request.status,
  statusLabel: UNBAN_STATUS_REGISTRY.get(request.status).label,
  submittedAt: request.submittedAt.toISOString(),
  updatedAt: request.statusChangedAt.toISOString(),
  decidedAt: request.decidedAt?.toISOString() ?? null,
  // Reopened request drops old answer
  reviewNote: request.decidedAt ? decryptField(request.reviewNote) : null,
  answers: readAnswers(request.answers).map((answer) => ({
    label: answer.label,
    text: answerText(answer),
  })),
  youtuberName,
})
