/**
 * System screen classes
 * @type {Record<string, string>}
 */

export const SYSTEM_SCREEN = {
  // Alone on the page
  stage: 'flex min-h-dvh items-center justify-center px-4 py-16 sm:px-6',
  // Inside the shell
  inset: 'flex min-h-[60dvh] items-center justify-center py-12',
  column: 'flex w-full max-w-lg flex-col items-center gap-4 text-center',
  word: 'font-[family-name:var(--font-display)] text-8xl leading-none font-bold tracking-tight text-[var(--color-ink-accent)] sm:text-9xl',
  title: 'text-2xl font-bold tracking-wide uppercase sm:text-3xl',
  description: 'max-w-sm text-sm leading-relaxed text-[var(--color-ink-subtle)] sm:text-base',
  reference: 'font-[family-name:var(--font-mono)] text-xs text-[var(--color-ink-subtle)]',
  action: 'pt-2',
  // Word inked like a rubber stamp
  stampWord:
    'stamp-strike -rotate-12 rounded-[var(--radius-lg)] border-[6px] border-double border-current px-5 py-1 font-[family-name:var(--font-display)] text-7xl leading-none font-bold tracking-tight text-[var(--color-danger)] uppercase opacity-90 sm:text-8xl',
} as const

/**
 * Update button above the account box, same width, sunset glass
 * @type {Record<string, string>}
 */

export const UPDATE_BUTTON = {
  wrapper: 'flex min-w-0 flex-col gap-1.5',
  button:
    'glass-sunset rail-fold w-full rounded-[var(--radius-xl)] border px-3 py-2 text-center text-sm font-semibold text-[var(--color-on-sunset)] transition-transform hover:brightness-105 active:scale-[0.98] motion-reduce:transition-none',
  note: 'glass-panel flex flex-col gap-2 rounded-[var(--radius-lg)] border px-3 py-2 text-xs text-[var(--color-ink-muted)]',
  actions: 'flex items-center justify-end gap-3',
  link: 'font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-ink-subtle)]',
} as const
