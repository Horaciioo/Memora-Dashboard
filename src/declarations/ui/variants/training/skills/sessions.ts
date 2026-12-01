/**
 * Work waiting for the viewer, beside the information box of a promotion
 * @type {Record<string, string>}
 */

export const SESSION_DESK = {
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
  count: 'mb-2 block text-xs font-semibold text-[var(--color-ink-subtle)]',
  list: 'flex flex-col gap-2',
  item: 'flex items-center gap-2',
  body: 'flex min-w-0 flex-col',
  name: 'truncate text-sm font-semibold',
  phase: 'truncate text-xs text-[var(--color-ink-subtle)]',
  start: 'mt-3 self-start',
} as const
