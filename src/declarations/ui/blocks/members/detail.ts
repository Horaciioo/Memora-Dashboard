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
  // Two properties side by side from the narrowest screen
  grid: `grid grid-cols-2 ${PROPERTY_SPACING.rows} ${PROPERTY_SPACING.columns}`,
  // Three on one line from md
  gridInline: `grid grid-cols-2 md:grid-cols-3 ${PROPERTY_SPACING.rows} ${PROPERTY_SPACING.columns}`,
  entry: `flex min-w-0 flex-col ${PROPERTY_SPACING.within}`,
  stack: `flex flex-col ${PROPERTY_SPACING.rows}`,
  // Side by side on a phone, one column from md
  stackPaired: `grid grid-cols-2 ${PROPERTY_SPACING.columns} md:flex md:flex-col ${PROPERTY_SPACING.rows}`,
  // Long text runs edge to edge
  entryWide: `flex min-w-0 flex-col col-span-2 ${PROPERTY_SPACING.within}`,
  label: PROPERTY_LABEL,
  value: `text-sm break-words ${PROPERTY_VALUE}`,
  empty: `text-sm ${EMPTY_VALUE}`,
  // Read value that opens its editor on click
  editable:
    '-mx-1.5 -my-0.5 cursor-pointer rounded-[var(--radius-sm)] px-1.5 py-0.5 transition-colors hover:bg-[var(--color-surface)]',
  // Same box while its editor is open
  editing: `relative ${EDITING_MARK}`,
} as const

/**
 * Statistic strip classes
 * @type {Record<string, string>}
 */

export const METRIC_BLOCK = {
  row: 'flex flex-wrap items-center gap-x-6 gap-y-2',
  entry: 'flex items-baseline gap-1.5',
  value: 'text-lg font-bold tabular-nums',
  label: 'text-xs text-[var(--color-ink-subtle)]',
} as const

/**
 * Green button of an observer, check then words
 * @type {Record<string, string>}
 */

export const OBSERVE_SUCCESS = {
  row: 'inline-flex items-center gap-2',
  // White disc, the green check reads on the green button
  mark: 'flex size-6 items-center justify-center rounded-full bg-white shadow-panel',
  markPop: 'observe-pop',
  glyph: 'size-5',
  textReveal: 'observe-reveal',
  // Green card, its rows share one padding so the divider sits centred between both texts
  box: 'overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-success)] text-sm font-semibold text-[var(--color-on-solid)] md:rounded-[1.25rem]',
  rowButton:
    'flex w-full items-center justify-center px-4 py-2.5 transition-[filter] duration-[var(--motion-duration-fast)] hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-focus)]',
  fold: 'grid grid-rows-[0fr] transition-[grid-template-rows] duration-[var(--motion-duration-slow)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  foldOpen: 'grid-rows-[1fr]',
  clip: 'min-h-0 overflow-hidden',
  divider: 'border-t border-[color-mix(in_srgb,var(--color-on-solid)_35%,transparent)]',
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
