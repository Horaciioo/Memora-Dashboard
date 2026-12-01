/**
 * Permission toggle board styles — a page title
 * @type {Record<string, string>}
 */

export const PERMISSION_TOGGLE_STYLES = {
  wrapper: 'flex flex-col gap-6',
  head: 'flex flex-wrap items-center gap-2',
  search: 'w-full sm:max-w-xs',
  tally: 'text-xs text-[var(--color-ink-subtle)] tabular-nums',
  dirty:
    'rounded-[var(--radius-sm)] bg-[var(--color-brand-600)] px-2 py-0.5 text-micro font-semibold text-[var(--color-on-brand)] tabular-nums',
  section: 'flex flex-col gap-2',
  sectionTitle: 'text-sm font-bold',
  rows: 'rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface px-3',
  row: 'flex items-center gap-4 py-3',
  rowChild: 'pl-4',
  rootRow: 'flex flex-wrap items-center gap-x-3',
  rootActions: 'flex shrink-0 items-center gap-1',
  divider: 'h-px bg-[var(--color-border-strong)]',
  identity: 'flex min-w-0 flex-1 flex-col gap-0.5',
  name: 'flex flex-wrap items-center gap-2 text-sm font-medium',
  nameChild: 'font-normal',
  description: 'text-xs text-[var(--color-ink-subtle)]',
  control: 'shrink-0',
  empty: 'px-2 py-8 text-center text-sm text-[var(--color-ink-subtle)]',
} as const
