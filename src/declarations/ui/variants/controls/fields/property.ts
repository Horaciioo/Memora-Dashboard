/**
 * Property title
 * @type {string}
 */

export const PROPERTY_LABEL = 'text-xs font-bold tracking-wide text-[var(--color-ink)] uppercase'

/**
 * Property content
 * @type {string}
 */

export const PROPERTY_VALUE = 'text-[var(--color-ink)]'

/**
 * Spacing between and within properties
 * @type {Record<string, string>}
 */

export const PROPERTY_SPACING = {
  // Between two properties
  rows: 'gap-y-5 sm:gap-y-7',
  columns: 'gap-x-4 sm:gap-x-10',
  // Between a title and its value
  within: 'gap-2',
  // Settings rows
  rowPadding: 'py-4',
} as const

/**
 * Empty content
 * @type {string}
 */

export const EMPTY_VALUE = 'text-[var(--color-ink-subtle)] italic'

/**
 * Mark of a value being edited, drawn outside its box so nothing moves
 * @type {string}
 */

export const EDITING_MARK = 'bg-[var(--color-surface)] ring-2 ring-[var(--color-pick)]'
