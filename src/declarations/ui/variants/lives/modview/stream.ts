/**
 * Stream window and the title under it
 * @type {Record<string, string>}
 */

export const MODVIEW_STREAM = {
  frame: 'aspect-video w-full bg-[var(--color-surface-sunken)]',
  // In the workspace the player takes the room the title leaves
  fill: 'min-h-0 w-full flex-1 bg-[var(--color-surface-sunken)]',
  embed: 'h-full w-full border-0',
  title: 'flex items-center gap-3 px-3 py-2.5',
  art: 'h-12 w-9 shrink-0 rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] object-cover',
  titleBody: 'min-w-0 flex-1',
  titleText: 'text-sm leading-snug font-semibold',
  viewers:
    'flex shrink-0 items-center gap-1.5 text-sm font-bold tabular-nums text-[var(--color-danger)]',
  viewersIcon: 'h-4 w-4',
  timers: 'flex shrink-0 items-center gap-3',
  timer: 'flex items-center gap-1.5 text-xs font-bold tabular-nums text-[var(--color-ink-subtle)]',
  timerRefresh:
    'rounded-[var(--radius-xs)] text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)]',
  timerSynced: 'text-[var(--color-success)]',
  category: 'text-xs text-[var(--color-ink-subtle)]',
  tags: 'mt-1.5 flex flex-wrap gap-1',
  tag: 'rounded-[var(--radius-xs)] border border-[var(--color-border)] px-1.5 py-0.5 text-xs font-semibold',
} as const

/**
 * Rise of a figure over the live
 * @type {Record<string, string>}
 */

export const MODVIEW_DELTA = {
  wrap: 'inline-flex shrink-0 items-center gap-0.5 self-center text-xs leading-none font-bold tabular-nums',
  glyph: 'h-3.5 w-3.5 shrink-0',
  good: 'text-[var(--color-success)]',
  bad: 'text-[var(--color-danger)]',
} as const
