'use client'

import { Section } from '@/components/structures/page/Section'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { JuniorTimeline } from '@/composites/academy/timeline/JuniorTimeline'
import { ModeratingNow } from '@/composites/shared/ModeratingNow'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { ACCOMPANIED_LIVES } from '@/declarations/ui/variants'

/**
 * Current live & timeline
 * @return {JSX.Element}
 */

export const JuniorOverview = () => {
  const { moderating } = useJuniorState()

  return (
    <div className={ACCOMPANIED_LIVES.groups}>
      {moderating && <ModeratingNow live={moderating} />}
      <Section title={ACADEMY_COPY.tabTimeline} bare>
        <JuniorTimeline />
      </Section>
    </div>
  )
}
