import {
  EDITING_MARK,
  EMPTY_VALUE,
  PROPERTY_LABEL,
  PROPERTY_SPACING,
  PROPERTY_VALUE,
} from '@/declarations/ui/variants/controls'

/**
 * Detail sheet classes
 * @type {Record<string, string>}
 */

export const DETAIL_BLOCK = {
  // Two properties side by side
  grid: `grid grid-cols-2 ${PROPERTY_SPACING.rows} ${PROPERTY_SPACING.columns}`,
  // Three on one line from md
  gridInline: `grid grid-cols-2 md:grid-cols-3 ${PROPERTY_SPACING.rows} ${PROPERTY_SPACING.columns}`,
  // One subject per line
  gridRow: `grid grid-cols-2 lg:grid-cols-4 ${PROPERTY_SPACING.rows} ${PROPERTY_SPACING.columns}`,
  rows: 'flex flex-col divide-y divide-[var(--color-border)] *:py-4 *:first:pt-0 *:last:pb-0',
  // Full width until lg
  entryRowWide: `flex min-w-0 flex-col col-span-2 lg:col-span-1 ${PROPERTY_SPACING.within}`,
  entry: `flex min-w-0 flex-col ${PROPERTY_SPACING.within}`,
  stack: `flex flex-col ${PROPERTY_SPACING.rows}`,
  // Side by side on a phone
  stackPaired: `grid grid-cols-2 ${PROPERTY_SPACING.columns} md:flex md:flex-col ${PROPERTY_SPACING.rows}`,
  // Long text runs edge to edge
  entryWide: `flex min-w-0 flex-col col-span-2 ${PROPERTY_SPACING.within}`,
  label: PROPERTY_LABEL,
  value: `text-sm break-words ${PROPERTY_VALUE}`,
  empty: `text-sm ${EMPTY_VALUE}`,
  // Read value opens editor on click
  editable:
    '-mx-1.5 -my-0.5 cursor-pointer rounded-[var(--radius-sm)] px-1.5 py-0.5 transition-colors hover:bg-[var(--color-surface)]',
  // Same box while editor open
  editing: `relative ${EDITING_MARK}`,
} as const

/**
 * Anchored responsables classes
 * @type {Record<string, string>}
 */

export const LEAD_BLOCK = {
  panel: 'flex flex-col gap-4',
  row: 'flex min-w-0 items-center gap-3',
  name: 'min-w-0 flex-1 truncate text-sm font-medium',
  note: 'text-xs text-[var(--color-ink-subtle)]',
} as const

/**
 * Divider classes
 * @type {Record<string, string>}
 */

export const DIVIDER_BLOCK = {
  row: 'flex items-center gap-4 py-6',
  rule: 'h-px flex-1 bg-[var(--color-border)]',
  label: 'shrink-0 text-micro font-semibold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  // Standalone rule between two list rows
  medium: 'h-px w-full bg-[var(--color-border-strong)]',
} as const
