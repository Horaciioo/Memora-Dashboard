/**
 * Creator channel cards, side by side
 * @type {Record<string, string>}
 */

export const CHANNEL_BLOCK = {
  list: 'flex flex-wrap gap-3',
  card: 'flex min-h-16 min-w-56 items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] px-4 py-3',
  glyph: 'h-9 w-9 shrink-0',
  body: 'min-w-0 space-y-0.5',
  name: 'text-sm font-bold tracking-tight',
  link: 'block truncate text-xs text-[var(--color-ink-subtle)] hover:underline',
  empty: 'text-sm italic text-[var(--color-ink-subtle)]',
} as const
