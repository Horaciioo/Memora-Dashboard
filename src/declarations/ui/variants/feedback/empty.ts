/**
 * Empty state styles
 * @type {Record<string, unknown>}
 */

export const EMPTY_STATE_STYLES = {
  frame:
    'card-surface relative flex flex-col items-center justify-center gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] px-6 py-16 after:pointer-events-none after:absolute after:content-[""] after:border after:border-dashed after:border-[var(--color-border-strong)] after:rounded-[var(--radius-lg)] after:inset-3 text-center',
  frameCompact:
    'card-surface relative flex flex-col items-center justify-center gap-2 rounded-[var(--radius-xl)] border border-[var(--color-border)] px-6 py-10 after:pointer-events-none after:absolute after:content-[""] after:border after:border-dashed after:border-[var(--color-border-strong)] after:rounded-[var(--radius-lg)] after:inset-2.5 text-center',
  start: { illustration: 'course-pop h-32 w-32' },
  filter: { illustration: 'course-pop h-28 w-28' },
  compact: { illustration: 'course-pop h-20 w-20' },
} as const

/**
 * Inline creation row styles
 * @type {Record<string, string>}
 */

export const ADD_ROW_STYLES = {
  base: 'flex w-full items-center justify-center gap-2 border border-dashed border-[var(--color-border-strong)] text-sm font-medium text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)] disabled:pointer-events-none disabled:opacity-50',
  row: 'rounded-[var(--radius-md)] px-4 py-3',
  // Same radius, padding and min height as the card it sits beside
  tiles: {
    session: 'min-h-28 flex-col rounded-[var(--radius-xl)] p-5',
    candidate: 'min-h-18 flex-col rounded-[var(--radius-lg)] p-4',
    note: 'min-h-24 flex-col rounded-[var(--radius-lg)] p-4',
    column: 'min-h-24 flex-col rounded-[var(--radius-xl)] p-2.5',
    channel: 'min-h-16 flex-col rounded-[var(--radius-lg)] px-4 py-3',
    offense: 'min-h-16 flex-col rounded-[var(--radius-md)] px-4 py-3',
  },
  icon: 'h-4 w-4',
} as const
