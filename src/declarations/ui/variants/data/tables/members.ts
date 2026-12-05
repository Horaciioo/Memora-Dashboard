/**
 * Admin tab of a moderator file
 * @type {Record<string, string>}
 */

export const MEMBER_ADMIN = {
  stack: 'flex flex-col gap-6',
  // State lines & their button
  state: 'flex flex-col gap-3',
  stateLine: 'flex items-center gap-2 text-sm',
  stateGlyph: 'h-5 w-5 shrink-0',
  stateEmphasis: 'font-bold',
  stateTones: {
    success: 'text-[var(--color-success)]',
    caution: 'text-[var(--color-caution)]',
    danger: 'text-[var(--color-danger)]',
  },
  stateActions: 'flex flex-wrap gap-2 pt-1',
  // Gestures side by side
  split: 'flex flex-col sm:flex-row',
  // Role box left
  pair: 'grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2',
  cell: 'relative flex min-w-0 flex-1 flex-col items-center gap-2 px-2 py-4 text-center not-first:before:absolute not-first:before:inset-x-4 not-first:before:top-0 not-first:before:h-px sm:not-first:before:inset-x-auto sm:not-first:before:inset-y-4 sm:not-first:before:left-0 sm:not-first:before:h-auto sm:not-first:before:w-px not-first:before:bg-[var(--color-border)] sm:px-4',
  cellNote: 'text-xs text-[var(--color-ink-subtle)]',
  cellDetail: 'text-xs font-bold tabular-nums',
  // Sanction drawer fields
  form: 'flex flex-col gap-5',
} as const
