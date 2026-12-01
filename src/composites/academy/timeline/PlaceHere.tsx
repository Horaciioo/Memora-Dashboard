'use client'

import { Button } from '@/components/elements/actions/Button'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { usePlacement } from '@/core/hooks/data/academy/useSteering'
import { canBePlaced, isPlacement } from '@/core/lib/academy/journey/steering'
import { STEERING_COPY } from '@/declarations/academy/steering'
import { PARKOUR_STEP } from '@/declarations/ui/variants'

/**
 * Place junior on moment
 * @param {Object} props - Component props
 * @param {string} props.stepKey - Moment of the journey
 * @return {JSX.Element | null}
 */

export const PlaceHere = ({ stepKey }: { stepKey: string }) => {
  const { timeline, can } = useJuniorState()
  const { isSaving, place } = usePlacement()

  if (!can.lead || !isPlacement(stepKey) || !canBePlaced(timeline.phase)) return null

  return (
    <div className={PARKOUR_STEP.actions}>
      <Button
        variant="secondary"
        icon="climb"
        isLoading={isSaving}
        onClick={() => void place(timeline.juniorId, stepKey)}
      >
        {STEERING_COPY.placeHere}
      </Button>
    </div>
  )
}
