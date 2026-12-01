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

/**
 * Guided walkthrough
 * @type {Record<string, string>}
 */

export const GUIDE_TOUR = {
  // Dims the page around the control
  ring: 'pointer-events-none fixed z-[70] rounded-[var(--radius-md)] ring-2 ring-[var(--color-pick)] shadow-[0_0_0_9999px_var(--color-scrim)] transition-[top,left,width,height] duration-[var(--motion-duration-base)]',
  bubble:
    'fixed z-[71] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] glass-panel p-4 shadow-[var(--shadow-md)]',
  counter:
    'font-[family-name:var(--font-mono)] text-xs tracking-wide text-[var(--color-ink-subtle)] uppercase',
  title: 'text-base font-bold',
  body: 'text-sm text-[var(--color-ink)]',
  actions: 'mt-1 flex items-center justify-between gap-2',
} as const
