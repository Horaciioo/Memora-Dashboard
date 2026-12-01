/**
 * Search launcher classes
 * @type {Record<string, string>}
 */

export const SEARCH_LAUNCHER = {
  bar: 'glass-panel flex w-full items-center gap-2.5 rounded-[var(--radius-lg)] px-3.5 py-3 text-left text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)]',
  // Slim bar beside the bell
  sheetBar:
    'glass-panel flex min-w-0 flex-1 items-center gap-2 rounded-[var(--radius-lg)] px-3 py-2 text-left text-sm text-[var(--color-ink-subtle)]',
  barLabel: 'flex-1 truncate text-body',
  // Memora brain in the bar
  brain: 'h-5 shrink-0',
} as const
