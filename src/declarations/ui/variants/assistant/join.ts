/**
 * Public install talk
 * @type {Record<string, string>}
 */

export const JOIN_STYLES = {
  // Window height with inner scroll
  page: 'flex h-dvh flex-col gap-4 px-4 pt-[calc(env(safe-area-inset-top)+1rem)] pb-[env(safe-area-inset-bottom)] lg:grid lg:grid-cols-[14rem_minmax(0,1fr)_14rem] lg:grid-rows-[minmax(0,1fr)] lg:gap-8 lg:p-8',
  // Dashboard frame
  embedded:
    'flex h-[calc(100dvh-12rem)] flex-col gap-4 px-4 pt-4 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)_14rem] lg:grid-rows-[minmax(0,1fr)] lg:gap-8',
  steps: 'flex shrink-0 justify-center gap-4 lg:flex-col lg:justify-start lg:self-start',
  step: 'text-sm font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  stepCurrent: '!text-[var(--color-ink)]',
  stepDone: 'line-through',
  thread: 'min-h-0 flex-1 overflow-y-auto overscroll-contain',
  // Rests on the bottom
  column: 'mx-auto flex min-h-full w-full max-w-xl flex-col justify-end gap-0.5 pb-8',
  mine: 'replica-message-in mt-5 ml-auto max-w-[80%] rounded-[var(--radius-lg)] bg-[var(--color-surface-sunken)] px-3.5 py-2 text-body break-words',
  answers: 'mt-3 flex flex-col items-start gap-1',
  answer:
    'inline-flex min-h-11 cursor-pointer items-center text-left text-body font-semibold underline underline-offset-4 hover:text-[var(--color-ink-accent)] disabled:opacity-50',
} as const
