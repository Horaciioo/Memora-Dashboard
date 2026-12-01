'use client'

import { StepTimeline } from '@/composites/search/assistant/timeline/StepTimeline'
import { useRecapAgenda } from '@/core/store/recapAgenda'
import { RECAP_CHAPTERS } from '@/declarations/recap/chapters'
import type { RecapChapterName } from '@/declarations/recap/chapters'
import { INTELLIGENCE_COPY } from '@/declarations/intelligence/copy'
import { INTELLIGENCE_STYLES } from '@/declarations/ui/variants'

export interface RecapAgendaProps {
  // Memora talks about the subject picked
  onPick: (chapter: RecapChapterName) => void
}

/**
 * Subjects of the recap
 * @param {(chapter: RecapChapterName) => void} onPick - Opens the sub-talk of a subject
 * @return {JSX.Element | null}
 */

export const RecapAgenda = ({ onPick }: RecapAgendaProps) => {
  const { chapters, done, current, isPoint, heading, labels } = useRecapAgenda()
  if (chapters.length === 0) return null

  const title = heading ?? INTELLIGENCE_COPY.agendaTitle

  return (
    <aside className={INTELLIGENCE_STYLES.agenda} aria-label={title}>
      <h2 className={INTELLIGENCE_STYLES.agendaTitle}>{title}</h2>
      <StepTimeline
        label={title}
        steps={chapters.map((chapter) => ({
          key: chapter,
          label: labels[chapter] ?? RECAP_CHAPTERS[chapter as RecapChapterName],
          isCurrent: current === chapter,
          isDone: done.includes(chapter),
          // Only recap subjects are clickable
          onPick: isPoint ? undefined : () => onPick(chapter as RecapChapterName),
        }))}
      />
    </aside>
  )
}
