'use client'

import { useState } from 'react'

import { AddRow } from '@/components/structures/inline/AddRow'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { ReviewCard } from '@/composites/academy/review/ReviewCard'
import { ReviewRow } from '@/composites/academy/review/ReviewRow'
import { reviewStageOf } from '@/core/lib/academy/journey/parkour'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { LIST_STYLES } from '@/declarations/ui/variants'

/**
 * Check-ins as unfolding rows
 * @return {JSX.Element}
 */

export const ReviewDesk = () => {
  const { file, can, reviewForm } = useJuniorState()
  const [picked, setPicked] = useState<string | null>(null)

  const stage = reviewStageOf(file.junior.stage)
  const owed = stage && !file.reviews.some((review) => review.stage === stage)

  return (
    <div className={LIST_STYLES.stack}>
      {/* Oldest first reads as journey */}
      {[...file.reviews].reverse().map((review) => (
        <div key={review.id} className={LIST_STYLES.stack}>
          <ReviewRow
            stage={review.stage}
            review={review}
            isOpen={picked === review.id}
            onClick={() => setPicked(picked === review.id ? null : review.id)}
          />
          {picked === review.id && <ReviewCard review={review} />}
        </div>
      ))}
      {owed ? (
        <ReviewRow stage={stage} disabled={!can.writeReviews} onClick={() => reviewForm()} />
      ) : (
        <AddRow
          label={ACADEMY_COPY.reviewAdd}
          disabled={!can.writeReviews}
          onClick={() => reviewForm()}
        />
      )}
    </div>
  )
}
