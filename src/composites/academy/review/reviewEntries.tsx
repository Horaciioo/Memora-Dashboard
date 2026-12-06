import { Markdown } from '@/components/elements/display/text/Markdown'
import { Status } from '@/components/elements/display/Status'
import type { EditableEntry } from '@/components/structures/inline/EditableDetailGrid'
import { advicesFor } from '@/core/lib/academy/journey/parkour'
import { ACADEMY_FIELD_COPY } from '@/declarations/academy/copy'
import { REVIEW_ADVICE_REGISTRY } from '@/declarations/academy/registries'
import { REVIEW_CARD } from '@/declarations/ui/variants'
import type { FieldDefinition, FormValues } from '@/types/content/forms'
import type { AcademyReviewView } from '@/types/training/academy'

/**
 * Rows of one check-in sheet
 * @param {AcademyReviewView['stage']} stage - Check-in stage
 * @param {FieldDefinition[]} fields - Declarations of the form
 * @param {FormValues} values - Current values
 * @return {EditableEntry[]} - Rows in display order
 */

export const reviewEntries = (
  stage: AcademyReviewView['stage'],
  fields: FieldDefinition[],
  values: FormValues
): EditableEntry[] => {
  const asksAdvice = advicesFor(stage).length > 0
  const fieldFor = (name: string) => fields.find((field) => field.name === name)!
  const text = (name: string) => (typeof values[name] === 'string' ? (values[name] as string) : '')
  const advice = text('advice') as keyof typeof REVIEW_ADVICE_REGISTRY.map

  return [
    ...(asksAdvice
      ? [
          {
            label: ACADEMY_FIELD_COPY.advice,
            field: fieldFor('advice'),
            display: advice ? (
              <Status
                label={REVIEW_ADVICE_REGISTRY.label(advice)}
                accent={REVIEW_ADVICE_REGISTRY.get(advice).accent}
              />
            ) : null,
          },
        ]
      : []),
    {
      label: ACADEMY_FIELD_COPY.feeling,
      field: fieldFor('feeling'),
      display: text('feeling') ? (
        <span className={REVIEW_CARD.feeling}>{text('feeling')}</span>
      ) : null,
      wide: true,
    },
    {
      label: ACADEMY_FIELD_COPY.reviewSummary,
      field: fieldFor('summary'),
      display: text('summary') ? <Markdown source={text('summary')} /> : null,
      wide: true,
    },
  ]
}
