/**
 * Notification bubble classes
 * @type {Record<string, string>}
 */

export const NUDGE = {
  // Centred on the entry
  anchor: 'fixed z-[45] hidden -translate-y-1/2 md:block',
  // One shadow over bubble and tip
  bubble:
    'nudge-enter relative flex items-center gap-1 rounded-full bg-[var(--color-ink)] py-1 pr-1 pl-4 text-[var(--color-surface)] [filter:drop-shadow(0_0.5rem_1rem_color-mix(in_srgb,var(--color-ink)_20%,transparent))]',
  closing: 'nudge-close',
  // Tip aimed at the entry
  tail: 'pointer-events-none absolute top-1/2 -left-[0.5625rem] h-[1.125rem] w-3 -translate-y-1/2 text-[var(--color-ink)]',
  label: 'relative truncate py-1.5 text-left text-sm font-semibold',
  close:
    'relative flex size-8 shrink-0 items-center justify-center rounded-full text-[var(--color-surface)]/80 transition-colors hover:bg-[var(--color-surface)]/15 hover:text-[var(--color-surface)]',
  closeIcon: 'h-4 w-4',
} as const
