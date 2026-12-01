import { NEST_TINT } from '@/declarations/ui/nest'

/**
 * Floating hint layer and bubble classes
 * @type {Record<string, string>}
 */

export const FLOATING_HINT = {
  layer: 'pointer-events-none fixed inset-0 z-[75]',
  bubble:
    'floating-hint-bubble pointer-events-none absolute flex -translate-x-1/2 -translate-y-full items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border)] glass-panel px-3 py-1.5 text-xs shadow-[var(--shadow-md)]',
  icon: 'h-3.5 w-3.5',
} as const

/**
 * Boxes in a box: groups on slightly raised cards inside one panel
 * @type {Record<string, string>}
 */

export const NESTED_BOX = {
  // Outer panel padding and gap between groups
  frame: 'flex flex-col gap-2.5 p-2.5',
  // Panel colour tinted by ink, so it reads on any palette and in rail context
  group: `glide-host nest-rows flex flex-col gap-0.5 rounded-[var(--radius-lg)] ${NEST_TINT} p-1`,
} as const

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
