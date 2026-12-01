import {
  PROPERTY_SPACING,
  PROPERTY_LABEL,
} from '@/declarations/ui/variants/controls/fields/property'

/**
 * Field grid of a form
 * @type {Record<string, string>}
 */

export const FORM_GRID = {
  split: `grid grid-cols-1 sm:grid-cols-2 ${PROPERTY_SPACING.rows} ${PROPERTY_SPACING.columns}`,
  single: `grid grid-cols-1 ${PROPERTY_SPACING.rows}`,
  // Column whose last field takes the height left
  fill: `flex flex-1 flex-col ${PROPERTY_SPACING.rows}`,
} as const

/**
 * Settings rows styles
 * @type {Record<string, string>}
 */

export const FORM_ROWS = {
  list: 'flex flex-col divide-y divide-[var(--color-border)]',
  line: `flex items-center justify-between gap-4 ${PROPERTY_SPACING.rowPadding}`,
  block: `flex flex-col ${PROPERTY_SPACING.within} ${PROPERTY_SPACING.rowPadding}`,
  label: `min-w-0 flex-1 ${PROPERTY_LABEL}`,
  control: 'w-1/2 max-w-xs shrink-0',
  error: 'pb-2 text-xs text-[var(--color-danger)]',
} as const
