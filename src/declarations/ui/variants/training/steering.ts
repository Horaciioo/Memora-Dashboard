/**
 * Admin tab of a promotion
 * @type {Record<string, string>}
 */

export const STEERING_STYLES = {
  list: 'flex flex-col gap-3',
  card: 'flex flex-wrap items-center gap-4 rounded-[var(--radius-lg)] bg-[var(--color-surface-raised)] p-4',
  glyph: 'size-6 shrink-0 text-[var(--color-ink-accent)]',
  body: 'flex min-w-0 flex-1 flex-col gap-1',
  title: 'text-base font-bold',
  lead: 'text-sm text-[var(--color-ink-subtle)]',
  tally: 'text-sm font-semibold tabular-nums',
  waiting: 'text-sm text-[var(--color-ink-subtle)]',
  hint: 'text-xs text-[var(--color-ink-subtle)] pb-2',
} as const
