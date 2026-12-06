import { Byline } from '@/components/elements/display/avatars/Byline'
import { Status } from '@/components/elements/display/Status'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { ACADEMY_STAGE_REGISTRY, REVIEW_STATUS_REGISTRY } from '@/declarations/academy/registries'
import { LIST_STYLES } from '@/declarations/ui/variants'
import type { AcademyReviewView } from '@/types/training/academy'
import type { AcademyStageName } from '@/utils/constants/access/hierarchy'
import { cn } from '@/utils/classnames'
import { formatDay } from '@/utils/format/time/dates'

export interface ReviewRowProps {
  stage: AcademyStageName
  // Missing while still owed
  review?: AcademyReviewView
  isOpen?: boolean
  disabled?: boolean
  onClick: () => void
}

/**
 * One check-in on one row
 * @param {ReviewRowProps} props - Check-in & its click
 * @return {JSX.Element}
 */

export const ReviewRow = ({ stage, review, isOpen, disabled, onClick }: ReviewRowProps) => {
  const status = review && REVIEW_STATUS_REGISTRY.get(review.status)

  return (
    <button
      type="button"
      aria-expanded={review ? isOpen : undefined}
      disabled={disabled}
      className={cn(LIST_STYLES.item, LIST_STYLES.itemClickable, 'w-full text-left')}
      onClick={onClick}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-medium">{ACADEMY_STAGE_REGISTRY.label(stage)}</span>
        {review && (
          <span className="text-xs text-[var(--color-ink-subtle)]">
            <Byline
              name={review.authorName}
              avatar={review.authorAvatar}
              date={formatDay(review.heldAt)}
            />
          </span>
        )}
      </span>
      <Status
        label={status?.label ?? ACADEMY_COPY.reviewDue}
        accent={status?.accent}
        muted={!status}
      />
    </button>
  )
}
