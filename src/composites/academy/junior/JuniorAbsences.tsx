import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { Section } from '@/components/structures/page/Section'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { AbsenceCards } from '@/composites/academy/presences/AbsenceCards'
import { ACADEMY_COPY } from '@/declarations/academy/copy'

/**
 * Absences the junior declared
 * @return {JSX.Element}
 */

export const JuniorAbsences = () => {
  const { absences } = useJuniorState()

  return (
    <Section title={ACADEMY_COPY.absencesTitle} bare>
      {absences.length === 0 ? (
        <EmptyState
          figure="absences"
          title={ACADEMY_COPY.absencesEmptyTitle}
          description={ACADEMY_COPY.absencesEmpty}
        />
      ) : (
        <AbsenceCards absences={absences} />
      )}
    </Section>
  )
}
