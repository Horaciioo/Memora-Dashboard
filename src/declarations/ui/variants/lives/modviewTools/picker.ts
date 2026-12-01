/**
 * Viewer name field of the offence rail
 * @type {Record<string, string>}
 */

export const MODVIEW_PICKER = {
  root: 'relative',
  input:
    'w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-sm outline-none placeholder:text-[var(--color-ink-subtle)] focus:border-[var(--color-ink-subtle)]',
  list: 'absolute inset-x-0 top-full z-10 mt-1 flex max-h-48 flex-col overflow-y-auto rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-1 shadow-[var(--shadow-md)]',
  option:
    'w-full rounded-[var(--radius-sm)] px-2 py-1.5 text-left text-sm font-semibold transition-colors hover:bg-[var(--color-hover)]',
  empty: 'px-2 py-1.5 text-xs text-[var(--color-ink-subtle)] italic',
} as const
