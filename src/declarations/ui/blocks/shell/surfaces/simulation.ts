/**
 * Simulated view pill
 * @type {Record<string, string>}
 */

export const SIMULATION_BLOCK = {
  fold: 'grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-[var(--motion-duration-slow)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  foldOpen:
    'grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-[var(--motion-duration-slow)] ease-[var(--motion-ease-out)] motion-reduce:transition-none',
  clip: 'min-h-0 overflow-hidden',
  pill: 'mb-2 flex flex-col gap-2 rounded-xl border border-[var(--view)]/40 bg-[var(--view)]/10 p-3 text-xs',
  text: 'text-[var(--color-ink)]',
  leave:
    'self-start rounded-full bg-[var(--view)]/20 px-3 py-1 font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--view)]/30 disabled:opacity-50',
}
