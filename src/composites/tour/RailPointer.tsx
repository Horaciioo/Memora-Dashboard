'use client'

import { Button } from '@/components/elements/actions/Button'
import { TourBubble } from '@/composites/tour/TourBubble'
import { TourSpotlight } from '@/composites/tour/TourSpotlight'
import { useBeaconRect } from '@/core/hooks/interaction/layout/measure/useBeaconRect'
import { HOME_BEACON, routeBeacon } from '@/declarations/ui/decor/beacons'
import { TOUR_COPY } from '@/declarations/tour/copy'
import { useTour } from '@/managers/front-end/TourManager'

export interface RailPointerProps {
  route: string
  // Page name in rail
  label: string
}

/**
 * Next page menu waits click
 * @param {RailPointerProps} props - Page waiting
 * @return {JSX.Element}
 */

export const RailPointer = ({ route, label }: RailPointerProps) => {
  const { skip } = useTour()
  const target = useBeaconRect(routeBeacon(route))
  // Page taking menu keeps way home
  const back = useBeaconRect(target.isAbsent ? HOME_BEACON : null)
  const rect = target.rect ?? back.rect
  const body = target.isAbsent && back.rect ? TOUR_COPY.pointerBackBody : TOUR_COPY.pointerBody

  return (
    <>
      {rect && <TourSpotlight rect={rect} isInteractive />}
      <TourBubble
        rect={rect}
        title={TOUR_COPY.pointerTitle.replace('{label}', label)}
        body={body.replace('{label}', label)}
      >
        <Button variant="ghost" onClick={skip}>
          {TOUR_COPY.skipTour}
        </Button>
      </TourBubble>
    </>
  )
}
