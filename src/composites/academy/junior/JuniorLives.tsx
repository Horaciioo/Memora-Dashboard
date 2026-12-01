'use client'

import { JuniorPeriodLives } from '@/composites/academy/junior/JuniorPeriodLives'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { groupLivesByPeriod } from '@/core/lib/academy/periods/livePeriods'
import { ACCOMPANIED_LIVES } from '@/declarations/ui/variants'

/**
 * Lives junior called since PIM
 * @return {JSX.Element}
 */

export const JuniorLives = () => {
  const { lives, periods } = useJuniorState()

  return (
    <div className={ACCOMPANIED_LIVES.groups}>
      {groupLivesByPeriod(lives, periods).map((group) => (
        <JuniorPeriodLives key={group.key} group={group} />
      ))}
    </div>
  )
}
