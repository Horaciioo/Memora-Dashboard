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
