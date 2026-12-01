/**
 * Offence rail
 * @type {Record<string, string>}
 */

export const MODVIEW_RAIL = {
  root: 'surface-enter flex max-h-full min-h-0 w-72 shrink-0 flex-col self-start overflow-hidden select-text rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-md)]',
  head: 'flex items-center justify-between gap-2 border-b border-[var(--color-border)] py-2 pr-2 pl-4',
  title: 'min-w-0 text-base leading-tight font-bold tracking-tight',
  body: 'flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4',
  foot: 'flex flex-col gap-1.5 border-t border-[var(--color-border)] p-3',
  tags: 'flex flex-wrap gap-x-2 text-sm font-bold',
  condition: 'text-xs leading-snug text-[var(--color-ink-subtle)]',
  hint: 'text-xs text-[var(--color-ink-subtle)] italic',
  ladder: 'flex flex-col',
  step: 'relative flex gap-3 pb-4 last:pb-0',
  line: 'absolute top-7 bottom-1 left-3 w-px bg-[var(--color-border-strong)]',
  number:
    'z-10 flex size-6 shrink-0 items-center justify-center rounded-[var(--radius-xs)] bg-[var(--color-surface-sunken)] text-xs font-bold tabular-nums',
  numberNext: 'bg-[var(--color-brand-600)] text-[var(--color-on-brand)]',
  stepBody: 'flex min-w-0 flex-col gap-0.5 pt-0.5',
  // Rung that writes its command once a viewer is chosen
  stepButton:
    'w-full cursor-pointer rounded-[var(--radius-sm)] text-left transition-colors hover:bg-[var(--color-hover)]',
  stepDone: 'line-through opacity-50',
} as const
