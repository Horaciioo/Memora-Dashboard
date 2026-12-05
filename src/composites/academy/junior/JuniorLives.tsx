'use client'

import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { Section } from '@/components/structures/page/Section'
import { JuniorAbsences } from '@/composites/academy/junior/JuniorAbsences'
import { JuniorPeriodLives } from '@/composites/academy/junior/JuniorPeriodLives'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { groupLivesByPeriod } from '@/core/lib/academy/periods/livePeriods'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { ACCOMPANIED_LIVES } from '@/declarations/ui/variants'

/**
 * Absences then lives since PIM
 * @return {JSX.Element}
 */

export const JuniorLives = () => {
  const { file, can, lives, periods } = useJuniorState()

  return (
    <div className={ACCOMPANIED_LIVES.groups}>
      {/* Junior reads theirs elsewhere */}
      {file.junior.accountId !== can.viewerId && <JuniorAbsences />}
      {lives.length === 0 ? (
        <Section title={ACADEMY_COPY.tabPresences} bare>
          <EmptyState
            figure="meetings"
            title={ACADEMY_COPY.presencesEmptyTitle}
            description={ACADEMY_COPY.presencesEmptyDescription}
          />
        </Section>
      ) : (
        groupLivesByPeriod(lives, periods).map((group) => (
          <JuniorPeriodLives key={group.key} group={group} />
        ))
      )}
    </div>
  )
}
