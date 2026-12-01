/**
 * Table styles
 * @type {Record<string, string>}
 */

export const TABLE_STYLES = {
  wrapper:
    'w-full overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface',
  // The grid is desktop only
  table: 'hidden w-full min-w-full border-collapse text-sm md:table',
  headRow:
    'border-b border-[var(--color-border)] text-left text-xs tracking-wide text-[var(--color-ink-subtle)] uppercase',
  headCell: 'px-4 py-3 font-semibold whitespace-nowrap',
  sortable: 'inline-flex items-center gap-1 transition-colors hover:text-[var(--color-ink)]',
  row: 'border-b border-[var(--color-border)] transition-colors last:border-0 hover:bg-[var(--color-surface)]',
  rowActive: 'bg-[var(--color-brand-soft)]',
  cell: 'px-4 py-3 align-middle',
  cards: 'flex flex-col gap-2 p-2 md:hidden',
  card: 'flex w-full flex-col gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-3 text-left transition-[border-color]',
  cardOpen: 'cursor-pointer hover:border-[var(--color-border-strong)]',
  cardActive: 'bg-[var(--color-brand-soft)]',
  cardHead: 'text-sm font-medium',
  cardMeta: 'flex flex-wrap items-center gap-2 text-xs',
} as const

/**
 * Figure rule styles
 * @type {Record<string, string>}
 */

export const SUMMARY_BAR = {
  bar: 'grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[var(--color-border)] py-4 sm:flex sm:flex-wrap sm:divide-x sm:divide-[var(--color-border)] sm:gap-0',
  item: 'flex min-w-0 flex-col gap-1 sm:flex-1 sm:px-5 sm:first:pl-0 sm:last:pr-0',
  label:
    'font-[family-name:var(--font-mono)] text-micro tracking-wide text-[var(--color-ink-subtle)] uppercase',
  value: 'flex items-baseline gap-2',
  figure: 'text-2xl font-bold tracking-tight tabular-nums',
  hint: 'text-xs text-[var(--color-ink-subtle)]',
} as const

/**
 * Pagination styles
 * @type {Record<string, string>}
 */

export const PAGINATION_STYLES = {
  bar: 'flex flex-wrap items-center justify-between gap-3 pt-2',
  meta: 'text-xs text-[var(--color-ink-subtle)] tabular-nums',
  actions: 'flex gap-2',
} as const
