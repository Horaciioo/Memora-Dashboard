import type { FieldCondition, FieldDefinition, FormValues } from '@/types/content/forms'

/**
 * Check one display rule
 * @param {FieldCondition} condition - Rule
 * @param {FormValues} values - Current values
 * @return {boolean} - Rule holds
 */

export const holds = (condition: FieldCondition, values: FormValues): boolean => {
  const watched = values[condition.field] ?? null
  let match: boolean

  // Presence check wins over value checks
  if (condition.truthy !== undefined) {
    const filled = Array.isArray(watched) ? watched.length > 0 : Boolean(watched)
    match = condition.truthy ? filled : !filled
  } else if (condition.includes !== undefined) {
    match = Array.isArray(watched) && watched.includes(condition.includes)
  } else if (condition.oneOf) {
    match = condition.oneOf.includes(String(watched))
  } else {
    match = watched === condition.equals
  }

  return (condition.negate ? !match : match) && (!condition.and || holds(condition.and, values))
}

/**
 * Check field visibility
 * @param {FieldDefinition} field - Field declaration
 * @param {FormValues} values - Current values
 * @return {boolean} - Field shows
 */

export const isFieldVisible = (field: FieldDefinition, values: FormValues): boolean =>
  field.visibleWhen ? holds(field.visibleWhen, values) : true

/**
 * Keep visible fields only
 * @param {FieldDefinition[]} fields - Field declarations
 * @param {FormValues} values - Current values
 * @return {FieldDefinition[]} - Visible fields
 */

export const visibleFields = (fields: FieldDefinition[], values: FormValues): FieldDefinition[] =>
  fields.filter((field) => isFieldVisible(field, values))

/**
 * Narrow owned options to picked owners
 * @param {FieldDefinition} field - Field declaration
 * @param {FormValues} values - Current values
 * @return {FieldDefinition} - Field with its reachable options
 */

export const narrowOptions = (field: FieldDefinition, values: FormValues): FieldDefinition => {
  if (!field.options) return field

  const narrowed = narrowByOwner(field, values)
  const second = field.alsoOwnedBy ? values[field.alsoOwnedBy] : null
  if (!narrowed.options || typeof second !== 'string' || second === '') return narrowed

  // Second owner options show under pick
  return {
    ...narrowed,
    options: narrowed.options.filter(
      (option) => option.alsoOwner === undefined || option.alsoOwner === second
    ),
  }
}

/**
 * Narrow owned options to first owner
 * @param {FieldDefinition} field - Field declaration
 * @param {FormValues} values - Current values
 * @return {FieldDefinition} - Field with its reachable options
 */

const narrowByOwner = (field: FieldDefinition, values: FormValues): FieldDefinition => {
  if (!field.ownerField || !field.options) return field

  const picked = values[field.ownerField]
  const owners = Array.isArray(picked) ? picked : picked ? [String(picked)] : []
  if (owners.length === 0) return field

  // Inverse reading
  if (field.excludeOwned) {
    return {
      ...field,
      options: field.options.filter(
        (option) =>
          !(option.owner !== undefined && owners.includes(option.owner)) &&
          !option.owners?.some((owner) => owners.includes(owner))
      ),
    }
  }

  return {
    ...field,
    options: field.options.filter(
      (option) =>
        (!option.owner && !option.owners) ||
        (option.owner !== undefined && owners.includes(option.owner)) ||
        option.owners?.some((owner) => owners.includes(owner))
    ),
  }
}

/**
 * List unfilled required fields
 * @param {FieldDefinition[]} fields - Field declarations
 * @param {FormValues} values - Current values
 * @return {string[]} - Field names
 */

export const collectMissingRequired = (fields: FieldDefinition[], values: FormValues): string[] =>
  visibleFields(fields, values)
    .filter((field) => field.required)
    .filter((field) => {
      const value = values[field.name]
      if (Array.isArray(value)) return value.length === 0
      if (typeof value === 'boolean') return false
      return value === null || value === undefined || value === ''
    })
    .map((field) => field.name)

/**
 * Settle fields owned by changed field
 * @param {FieldDefinition[]} fields - Field declarations
 * @param {FormValues} values - Values after the change
 * @param {string} owner - Name of the field that changed
 * @return {FormValues} - Values with the owned fields settled
 */

export const settleOwned = (
  fields: FieldDefinition[],
  values: FormValues,
  owner: string
): FormValues => {
  const next = { ...values }

  for (const field of fields) {
    if ((field.ownerField !== owner && field.alsoOwnedBy !== owner) || !field.options) continue

    const reachable = new Set(
      (narrowOptions(field, next).options ?? [])
        .filter((option) => !option.disabled)
        .map((option) => option.value)
    )
    const current = next[field.name]

    if (field.defaultFromOwner) next[field.name] = values[owner] ? [...reachable] : []
    else if (field.defaultPicks && field.ownerField === owner) {
      // Picks proposed for chosen owner
      const proposed = field.defaultPicks[String(values[owner] ?? '')] ?? []
      next[field.name] = proposed.filter((value) => reachable.has(value))
    } else if (Array.isArray(current))
      next[field.name] = current.filter((value) => reachable.has(value))
    else if (typeof current === 'string' && !reachable.has(current)) next[field.name] = null
  }

  return next
}
