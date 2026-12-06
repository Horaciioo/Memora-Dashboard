'use client'

import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { Checkbox } from '@/components/elements/forms/inputs/Toggle'
import { Section } from '@/components/structures/page/Section'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { SECTION_STYLES } from '@/declarations/ui/variants'
import type { JuniorView } from '@/types/training/academy'
import { cn } from '@/utils/classnames'
import { formatDay } from '@/utils/format/time/dates'

/**
 * Line under one training
 * @param {JuniorView['trainings'][number]} training - Training ticked or not
 * @return {string | undefined} - Date & validator else mandatory mark
 */

const hintOf = (training: JuniorView['trainings'][number]) =>
  [
    training.completedAt ? formatDay(training.completedAt) : null,
    training.completedAt ? training.validatorName : null,
    !training.completedAt && training.mandatory ? ACADEMY_COPY.mandatory : null,
  ]
    .filter(Boolean)
    .join(', ') || undefined

/**
 * Trainings ticked by responsable
 * @return {JSX.Element}
 */

export const ValidationsTab = () => {
  const { file, can } = useJuniorState()
  const manual = file.junior.trainings.filter((training) => training.exercises === null)

  return (
    <Section title={ACADEMY_COPY.subjectChecks} description={ACADEMY_COPY.progressionLead} bare>
      {manual.length === 0 ? (
        <EmptyState
          figure="tasks"
          title={ACADEMY_COPY.checksEmptyTitle}
          description={ACADEMY_COPY.checksEmptyDescription}
        />
      ) : (
        <div
          className={cn(SECTION_STYLES.panel, SECTION_STYLES.panelPadded, 'flex flex-col gap-0.5')}
        >
          {manual.map((training) => (
            <Checkbox
              key={training.id}
              checked={training.completedAt !== null}
              disabled={!can.manage || file.isSaving}
              onChange={(checked) => void file.setTraining(training.id, checked)}
              label={training.name}
              hint={hintOf(training)}
            />
          ))}
        </div>
      )}
    </Section>
  )
}
