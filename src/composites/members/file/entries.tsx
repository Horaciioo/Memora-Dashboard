import { CopyValue } from '@/components/elements/actions/CopyValue'
import { RevealMark } from '@/components/elements/display/marks/RevealMark'
import type { EditableEntry } from '@/components/structures/inline/EditableDetailGrid'
import { ErasedValue } from '@/composites/members/ErasedValue'
import {
  functionRow,
  optionLabel,
  optionMarks,
  optionText,
  optionWithMark,
} from '@/composites/members/file/optionDisplay'
import { isFieldVisible } from '@/core/lib/forms/visibility'
import { ADMINISTRATION_ROLES } from '@/declarations/access/roles'
import { MEMBER_COPY, MEMBER_FIELD_COPY } from '@/declarations/members/copy'
import { TEMPORARY_KINDS, TEMPORARY_SEATS } from '@/declarations/members/seats'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import { FIELD_COPY } from '@/declarations/ui/copy'
import type { FieldDefinition, FormValues } from '@/types/content/forms'
import type { MemberSummary } from '@/types/people/members'
import { MemberRoles, MemberStatuses } from '@/utils/constants/access/hierarchy'
import { formatDay } from '@/utils/format/time/dates'

// Roles that sit in the Administration
const LEAD_ROLES: string[] = ADMINISTRATION_ROLES

// Contact fields edited in place
const CONTACT_FIELD_NAMES = ['discordId', 'birthday', 'languages', 'timezone']

// Assignment fields edited in place
const ASSIGNMENT_FIELD_NAMES = [
  'youtuberIds',
  'divisionId',
  'primaryFunctionIds',
  'secondaryFunctionIds',
  ...TEMPORARY_KINDS.map((kind) => TEMPORARY_SEATS[kind].field),
  'joinedAt',
  'leftAt',
]

// Unedited content lands behind portrait
export const INLINE_FIELD_NAMES = new Set([...CONTACT_FIELD_NAMES, ...ASSIGNMENT_FIELD_NAMES])

// Contact kept beside the portrait
const RAIL_FIELDS = ['discordId', 'birthday']

// Erased personal data never comes back
const ERASED_FIELDS = ['birthday', 'languages']

// Boxes of the file tab
const BOXES: { title: string; labels: string[] }[] = [
  {
    title: MEMBER_COPY.boxAccess,
    labels: [
      MEMBER_FIELD_COPY.memoraId,
      MEMBER_FIELD_COPY.primaryFunctions,
      MEMBER_FIELD_COPY.secondaryFunctions,
      FIELD_COPY.division,
    ],
  },
  {
    title: MEMBER_COPY.boxPresence,
    labels: [
      FIELD_COPY.joinedAt,
      FIELD_COPY.leftAt,
      FIELD_COPY.languages,
      MEMBER_FIELD_COPY.timezone,
    ],
  },
]

export interface MemberEntryContext {
  fields: FieldDefinition[]
  values: FormValues
  summary: MemberSummary
  isErased: boolean
}

export interface MemberEntryBox {
  title: string
  entries: EditableEntry[]
}

/**
 * Date text of a stored value
 * @param {FormValues[string]} value - Stored value
 * @return {string | null} - Formatted day
 */

const dayOf = (value: FormValues[string]): string | null =>
  typeof value === 'string' && value ? formatDay(value) : null

/**
 * Contact entries edited in place
 * @param {MemberEntryContext} context - Member fields & values
 * @return {EditableEntry[]} - Contact entries
 */

const contactEntries = ({ fields, values }: MemberEntryContext): EditableEntry[] => {
  const fieldFor = (name: string): FieldDefinition => fields.find((field) => field.name === name)!

  return [
    {
      label: FIELD_COPY.discordId,
      field: fieldFor('discordId'),
      display: values.discordId ? <CopyValue value={String(values.discordId)} /> : null,
    },
    {
      label: FIELD_COPY.birthday,
      field: fieldFor('birthday'),
      display:
        typeof values.birthday === 'string' && values.birthday ? (
          <span className={MEMBER_FILE.birthday}>
            {formatDay(values.birthday)}
            <RevealMark
              icon={values.celebrateBirthday ? 'success' : 'failure'}
              tone={values.celebrateBirthday ? 'success' : 'danger'}
              label={
                values.celebrateBirthday
                  ? MEMBER_COPY.birthdayCelebrated
                  : MEMBER_COPY.birthdayQuiet
              }
            />
          </span>
        ) : null,
    },
    {
      label: FIELD_COPY.languages,
      field: fieldFor('languages'),
      display: optionMarks(fieldFor('languages'), values.languages, 'flag'),
    },
    {
      label: MEMBER_FIELD_COPY.timezone,
      field: fieldFor('timezone'),
      display: optionText(fieldFor('timezone'), String(values.timezone ?? '')) || null,
    },
  ]
}

/**
 * Assignment entries edited in place
 * @param {MemberEntryContext} context - Member fields & values
 * @return {EditableEntry[]} - Assignment entries
 */

const assignmentEntries = ({ fields, values, summary }: MemberEntryContext): EditableEntry[] => {
  const fieldByName = new Map(fields.map((field) => [field.name, field]))
  const fieldFor = (name: string): FieldDefinition => fieldByName.get(name)!

  return [
    {
      label: MEMBER_FIELD_COPY.youtuber,
      field: fieldFor('youtuberIds'),
      display: optionMarks(fieldFor('youtuberIds'), values.youtuberIds, 'avatar'),
    },
    {
      label: FIELD_COPY.division,
      field: fieldFor('divisionId'),
      display:
        optionWithMark(fieldFor('divisionId'), values.divisionId, 'division') ??
        // Junior in no division yet
        (summary.role === MemberRoles.Junior || summary.status === MemberStatuses.Academy
          ? MEMBER_COPY.unofficial
          : null),
    },
    {
      label: MEMBER_FIELD_COPY.primaryFunctions,
      field: fieldFor('primaryFunctionIds'),
      display:
        optionMarks(
          fieldFor('primaryFunctionIds'),
          values.primaryFunctionIds,
          'glyph',
          functionRow
        ) ?? (LEAD_ROLES.includes(summary.role) ? MEMBER_COPY.administration : null),
    },
    {
      label: MEMBER_FIELD_COPY.secondaryFunctions,
      field: fieldFor('secondaryFunctionIds'),
      display: optionMarks(fieldFor('secondaryFunctionIds'), values.secondaryFunctionIds),
    },
    // Temporary function shows its session
    ...TEMPORARY_KINDS.flatMap((kind) => {
      const field = fieldByName.get(TEMPORARY_SEATS[kind].field)
      if (!field || !isFieldVisible(field, values)) return []

      return [
        { label: field.label, field, display: optionLabel(field, values[field.name] ?? null) },
      ]
    }),
    { label: FIELD_COPY.joinedAt, field: fieldFor('joinedAt'), display: dayOf(values.joinedAt) },
    { label: FIELD_COPY.leftAt, field: fieldFor('leftAt'), display: dayOf(values.leftAt) },
  ]
}

/**
 * Rail & box entries
 * @param {MemberEntryContext} context - Fields & values
 * @return {{ rail: EditableEntry[]; boxes: MemberEntryBox[] }} - Entries to draw
 */

export const memberEntries = (
  context: MemberEntryContext
): { rail: EditableEntry[]; boxes: MemberEntryBox[] } => {
  const contact = contactEntries(context)
  const assignment = assignmentEntries(context)

  const sealErased = (entry: EditableEntry): EditableEntry =>
    context.isErased && entry.field && ERASED_FIELDS.includes(entry.field.name)
      ? { label: entry.label, display: <ErasedValue /> }
      : entry

  const rail = [
    ...contact.filter((entry) => entry.field && RAIL_FIELDS.includes(entry.field.name)),
    ...assignment.filter((entry) => entry.label === MEMBER_FIELD_COPY.youtuber),
  ].map(sealErased)

  const fileContact = contact
    .filter((entry) => entry.field && !RAIL_FIELDS.includes(entry.field.name))
    .map(sealErased)

  const memoraId: EditableEntry = {
    label: MEMBER_FIELD_COPY.memoraId,
    display: <span className={MEMBER_FILE.memoraId}>{context.summary.id}</span>,
  }
  const pool = [memoraId, ...assignment, ...fileContact]

  return {
    rail,
    boxes: BOXES.map((box) => ({
      title: box.title,
      entries: box.labels
        .map((label) => pool.find((entry) => entry.label === label))
        .filter((entry): entry is EditableEntry => entry !== undefined),
    })),
  }
}
