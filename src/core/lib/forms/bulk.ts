import type { FieldDefinition, FieldKind, FormValues } from '@/types/content/forms'

// Inputs rewriting a whole selection
const BULK_KINDS: FieldKind[] = ['select', 'multiselect', 'date', 'datetime']

/**
 * Fields selection can be rewritten
 * @param {FieldDefinition[]} fields - Declarations of the record form
 * @return {FieldDefinition[]} - Optional
 */

export const bulkFieldsOf = (fields: FieldDefinition[]): FieldDefinition[] =>
  fields
    .filter((field) => BULK_KINDS.includes(field.kind) && !field.readOnly)
    .map((field) => ({
      ...field,
      required: false,
      span: 'full',
      // Nothing bulk form reads from siblings
      preset: undefined,
      visibleWhen: undefined,
      ownerField: undefined,
      defaultFromOwner: undefined,
      prefixFrom: undefined,
    }))

/**
 * Values the user actually filled
 * @param {FormValues} values - Bulk form values
 * @return {FormValues} - Touched fields only
 */

export const filledValues = (values: FormValues): FormValues =>
  Object.fromEntries(
    Object.entries(values).filter(
      ([, value]) => value !== null && value !== '' && !(Array.isArray(value) && value.length === 0)
    )
  )
