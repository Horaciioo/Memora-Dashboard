'use client'

import { Byline } from '@/components/elements/display/avatars/Byline'
import { Dotted } from '@/components/elements/display/text/Dotted'
import { Button } from '@/components/elements/actions/Button'
import { Status } from '@/components/elements/display/Status'
import { EditableDetailGrid } from '@/components/structures/inline/EditableDetailGrid'
import { reviewEntries } from '@/composites/academy/review/reviewEntries'
import { DecisionPanel } from '@/composites/academy/review/DecisionPanel'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { useRecordFile } from '@/core/hooks/data/work/useRecordFile'
import { API_ROUTES } from '@/core/lib/api/routes'
import { ACADEMY_COPY, REVIEW_ENTITY } from '@/declarations/academy/copy'
import { PARKOUR_COPY, PARKOUR_DECISIONS } from '@/declarations/academy/parkour'
import { ACADEMY_STAGE_REGISTRY, REVIEW_STATUS_REGISTRY } from '@/declarations/academy/registries'
import { REVIEW_CARD } from '@/declarations/ui/variants'
import { ACTION_COPY } from '@/declarations/ui/copy'
import { useMenu } from '@/managers/front-end'
import type { AcademyReviewView } from '@/types/training/academy'
import { AcademyStages, ReviewAdvices, ReviewStatuses } from '@/utils/constants/training/academy'
import { formatDay } from '@/utils/format/time/dates'

export interface ReviewCardProps {
  review: AcademyReviewView
}

/**
 * Voice check-in draft values
 * @param {AcademyReviewView} review - Check-in rendered
 * @return {JSX.Element}
 */

export const ReviewCard = ({ review }: ReviewCardProps) => {
  const { file, fields, can, setPendingReview } = useJuniorState()
  const { contextMenu } = useMenu()
  const record = useRecordFile({
    path: API_ROUTES.review(review.id),
    entity: REVIEW_ENTITY,
    initialValues: review.values,
  })

  const status = REVIEW_STATUS_REGISTRY.get(review.status)
  const isDraft = review.status === ReviewStatuses.Draft
  const isSubmitted = review.status === ReviewStatuses.Submitted
  const labels = PARKOUR_DECISIONS[review.stage] ?? {}

  const entries = reviewEntries(review.stage, fields.review, record.values)

  return (
    <article
      className={REVIEW_CARD.root}
      onContextMenu={contextMenu(
        [
          {
            id: 'delete',
            label: ACTION_COPY.delete,
            icon: 'remove',
            danger: true,
            disabled: !can.writeReviews || review.status === ReviewStatuses.Validated,
            onSelect: () => setPendingReview(review),
          },
        ],
        ACADEMY_STAGE_REGISTRY.label(review.stage)
      )}
    >
      <header className={REVIEW_CARD.head}>
        <h3 className={REVIEW_CARD.title}>{ACADEMY_STAGE_REGISTRY.label(review.stage)}</h3>
        <span className={REVIEW_CARD.meta}>
          <Byline
            name={review.authorName}
            avatar={review.authorAvatar}
            date={formatDay(review.heldAt)}
          />
        </span>
        <span className={REVIEW_CARD.tags}>
          <Status label={status.label} accent={status.accent} />
          {review.decision && labels[review.decision] && (
            <Status
              label={labels[review.decision] ?? ''}
              accent={review.decision === ReviewAdvices.Stop ? 'danger' : 'success'}
            />
          )}
        </span>
      </header>

      {isDraft && review.decisionNote && (
        <p className={REVIEW_CARD.decision}>
          <span className={REVIEW_CARD.decisionTitle}>{ACADEMY_COPY.reviewRejected}</span>
          {review.decisionNote}
        </p>
      )}

      <div className={REVIEW_CARD.rows}>
        <EditableDetailGrid
          entries={entries}
          values={record.values}
          issues={record.issues}
          disabled={!isDraft || !can.writeReviews}
          stacked
          onCommit={record.saveField}
        />
      </div>

      {review.decidedAt && (
        <p className={REVIEW_CARD.decision}>
          <span className={REVIEW_CARD.decisionTitle}>
            <Dotted
              items={[
                ACADEMY_COPY.reviewDecisionTitle,
                review.decidedByName,
                formatDay(review.decidedAt),
              ]}
            />
          </span>
          {review.decisionNote}
        </p>
      )}

      {isDraft && can.writeReviews && (
        <div className={REVIEW_CARD.actions}>
          <Button
            variant="primary"
            icon="forward"
            isLoading={file.isSaving}
            onClick={() => void file.submitReview(review.id)}
          >
            {review.stage === AcademyStages.ReviewOne
              ? PARKOUR_COPY.submitFirst
              : PARKOUR_COPY.submit}
          </Button>
        </div>
      )}

      {isSubmitted && can.validateReviews && (
        <DecisionPanel
          review={review}
          isSaving={file.isSaving}
          issues={file.issues}
          decide={file.decideReview}
        />
      )}
    </article>
  )
}
