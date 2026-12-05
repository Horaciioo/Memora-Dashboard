import { CreatorLabel } from '@/components/elements/display/RecordLabel'
import Link from '@/components/elements/navigation/AppLink'
import type { EditableEntry } from '@/components/structures/inline/EditableDetailGrid'
import type {
  JuniorFields,
  JuniorSurroundings,
} from '@/composites/academy/junior/JuniorFileContext'
import { ACADEMY_COPY, ACADEMY_FIELD_COPY } from '@/declarations/academy/copy'
import { ROUTES } from '@/declarations/navigation'
import type { JuniorView } from '@/types/training/academy'
import { formatDay } from '@/utils/format/time/dates'

/**
 * Properties listed in the identity box
 * @param {JuniorView} junior - Junior followed
 * @param {JuniorFields} fields - Declarations of the forms
 * @param {JuniorSurroundings} around - Sessions they belong to
 * @return {EditableEntry[]} - Entries in display order
 */

export const juniorEntries = (
  junior: JuniorView,
  fields: JuniorFields,
  around: JuniorSurroundings
): EditableEntry[] => {
  const fieldFor = (name: string) => fields.junior.find((field) => field.name === name)!

  return [
    {
      label: ACADEMY_FIELD_COPY.referent,
      field: fieldFor('referentId'),
      display: junior.referent ? (
        <CreatorLabel name={junior.referent.name} image={junior.referent.src} />
      ) : null,
    },
    {
      label: ACADEMY_FIELD_COPY.dispositif,
      field: fieldFor('dispositifId'),
      display: junior.dispositif?.name ?? null,
    },
    { label: ACADEMY_FIELD_COPY.startsAt, display: formatDay(junior.startedAt) },
    {
      label: ACADEMY_COPY.sheetSession,
      display: (
        <Link href={ROUTES.session(around.sessionId)} className="underline">
          {around.sessionTitle}
        </Link>
      ),
    },
    {
      label: ACADEMY_COPY.recruitmentAttached,
      display: around.recruitment ? (
        <Link href={around.recruitment.path} className="underline">
          {around.recruitment.name}
        </Link>
      ) : null,
    },
  ]
}
