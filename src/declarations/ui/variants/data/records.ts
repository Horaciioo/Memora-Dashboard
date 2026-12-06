/**
 * Small boxes three abreast
 * @type {Record<string, string>}
 */

export const RECORD_CARDS = {
  grid: 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3',
  card: 'flex h-full w-full min-w-0 flex-col items-start gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface p-3 text-left',
  head: 'flex w-full min-w-0 items-center gap-2',
  glyph: 'size-5 shrink-0',
  lead: 'shrink-0 text-sm text-[var(--color-ink-subtle)]',
  title: 'min-w-0 truncate text-sm font-bold',
  meta: 'w-full truncate text-xs text-[var(--color-ink-subtle)]',
  foot: 'mt-auto flex flex-wrap items-center gap-x-3 gap-y-1',
} as const
