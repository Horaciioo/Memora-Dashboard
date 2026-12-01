/**
 * Terms drawer
 * @type {Record<string, string>}
 */

export const MODVIEW_TERMS = {
  form: 'flex items-center gap-2',
  list: 'flex flex-wrap gap-1.5',
  hint: 'text-sm text-[var(--color-ink-subtle)]',
  // One small box per word, as the course boxes
  item: 'inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border)] card-surface py-0.5 pr-0.5 pl-2.5 text-sm shadow-[var(--shadow-sm)]',
  word: 'min-w-0 truncate font-medium',
  tools: 'flex shrink-0 items-center gap-1.5',
  remove:
    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  removeIcon: 'h-3 w-3',
} as const
