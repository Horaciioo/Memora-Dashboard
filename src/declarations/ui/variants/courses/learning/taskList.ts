/**
 * Task list of the home page
 * @type {Record<string, string>}
 */

export const TASK_LIST = {
  row: 'flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-[var(--color-surface)] focus-visible:bg-[var(--color-surface)] focus-visible:outline-none',
  mark: 'h-5 w-5 shrink-0',
  body: 'flex min-w-0 flex-1 flex-col gap-0.5',
  title: 'font-semibold',
  meta: 'text-xs text-[var(--color-ink-subtle)]',
  chevron: 'h-4 w-4 shrink-0 text-[var(--color-ink-subtle)]',
} as const
