import { Fragment } from 'react'
import type { ReactNode } from 'react'

import { OptionMark } from '@/components/elements/forms/selects/OptionMark'
import { MEMBER_BLOCK } from '@/declarations/ui/blocks'
import type {
  FieldDefinition,
  FieldOption,
  FieldValue,
  OptionMark as OptionMarkKind,
} from '@/types/content/forms'

// Functions of a junior in training
const JUNIOR_RESPONSABLE_PREFIX = 'Junior Responsable'
const JUNIOR_FUNCTION_PREFIX = 'Junior'

/**
 * Primary function row levels
 * @param {FieldOption} option - Function option
 * @return {number} - Row index
 */

export const functionRow = (option: FieldOption): number =>
  option.label.startsWith(JUNIOR_RESPONSABLE_PREFIX)
    ? 2
    : option.label.startsWith(JUNIOR_FUNCTION_PREFIX)
      ? 1
      : 0

/**
 * Label of a select value
 * @param {FieldDefinition} field - Field carrying the options
 * @param {FieldValue} value - Stored value
 * @return {ReactNode} - Matching option label
 */

export const optionLabel = (field: FieldDefinition, value: FieldValue): ReactNode => {
  if (typeof value !== 'string' || value === '') return null

  return field.options?.find((option) => option.value === value)?.label ?? null
}

/**
 * Select value with mark
 * @param {FieldDefinition} field - Field carrying the options
 * @param {FieldValue} value - Stored value
 * @param {OptionMarkKind} mark - Mark drawn before the label
 * @return {ReactNode} - Marked label
 */

export const optionWithMark = (
  field: FieldDefinition,
  value: FieldValue,
  mark: OptionMarkKind
): ReactNode => {
  if (typeof value !== 'string' || value === '') return null

  const option = field.options?.find((entry) => entry.value === value)
  if (!option) return null

  return (
    <span className={MEMBER_BLOCK.mark}>
      <OptionMark mark={mark} option={option} />
      {option.label}
    </span>
  )
}

/**
 * Label of one stored entry
 * @param {FieldDefinition} field - Field carrying the options
 * @param {string} value - Stored entry
 * @return {string} - Matching option label
 */

export const optionText = (field: FieldDefinition, value: string): string =>
  field.options?.find((option) => option.value === value)?.label ?? value

/**
 * Selected multiselect options
 * @param {FieldDefinition} field - Field carrying the options
 * @param {FieldValue} value - Stored value
 * @param {OptionMarkKind} [mark] - Glyph drawn before each label
 * @param {(option: FieldOption) => number} [groupOf] - Row an option belongs to
 * @return {ReactNode} - Marked labels
 */

export const optionMarks = (
  field: FieldDefinition,
  value: FieldValue,
  mark: OptionMarkKind = 'glyph',
  groupOf: (option: FieldOption) => number = () => 0
): ReactNode => {
  if (!Array.isArray(value)) return null

  const options = value
    .map((entry) => field.options?.find((option) => option.value === entry))
    .filter((option): option is FieldOption => option !== undefined)

  if (options.length === 0) return null

  const rows: FieldOption[][] = []
  options.forEach((option) => {
    const index = groupOf(option)
    rows[index] = [...(rows[index] ?? []), option]
  })

  return (
    <span className={MEMBER_BLOCK.rows}>
      {rows
        .filter((row) => row !== undefined)
        .map((row, index) => (
          <Fragment key={row[0].value}>
            {index > 0 && <span aria-hidden="true" className={MEMBER_BLOCK.divider} />}
            <span className={MEMBER_BLOCK.marks}>
              {row.map((option) => (
                <span key={option.value} className={MEMBER_BLOCK.mark}>
                  <OptionMark mark={mark} option={option} />
                  {option.label}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
    </span>
  )
}
