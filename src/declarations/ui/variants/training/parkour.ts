import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Current PIM step side view
 * @type {Record<string, string>}
 */

export const PARKOUR_STEP = {
  actions: 'flex flex-wrap items-center gap-2 pt-1',
  lives: 'flex flex-col gap-1.5',
  livesValue: 'text-sm font-bold tabular-nums',
  link: 'flex flex-wrap items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-surface-sunken)] px-3 py-2 font-mono text-xs break-all',
  hint: 'text-xs text-[var(--color-ink-subtle)]',
} as const

/**
 * Erased personal data value
 * @type {Record<string, string>}
 */

export const ERASED_VALUE = {
  text: 'cursor-help font-semibold text-[var(--color-danger)]',
} as const

/**
 * Lives a junior accompanied
 * @type {Record<string, string>}
 */

export const ACCOMPANIED_LIVES = {
  root: 'flex flex-col gap-2',
  rootUpcoming: 'opacity-50',
  groups: 'flex flex-col gap-6',
  label: PROPERTY_LABEL,
  head: 'flex w-full cursor-pointer flex-col disabled:cursor-default gap-0.5 text-left',
  titleRow: 'flex items-center gap-2',
  tally: 'text-caption text-[var(--color-ink-subtle)]',
  tallyCount: 'font-bold tabular-nums',
  chevron: 'size-4 shrink-0 text-[var(--color-ink-subtle)] transition-transform',
  chevronOpen: 'rotate-180',
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
  glyph: 'h-5 w-5 shrink-0',
  body: 'flex min-w-0 flex-1 flex-col',
  creator: 'text-sm font-bold',
  figure: 'font-bold tabular-nums',
  figureZero: 'font-normal text-[var(--color-ink-subtle)]',
  tallies: 'flex flex-wrap items-center justify-end gap-x-4 gap-y-1',
  title: 'truncate text-xs text-[var(--color-ink-subtle)]',
  date: 'shrink-0 text-xs text-[var(--color-ink-subtle)]',
} as const

/**
 * Absences a junior declared
 * @type {Record<string, string>}
 */

export const JUNIOR_ABSENCES = {
  root: 'flex flex-col gap-2',
  label: PROPERTY_LABEL,
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
  dates: 'min-w-0 flex-1 text-sm font-bold',
  duration: 'shrink-0 text-xs text-[var(--color-ink-subtle)]',
} as const

/**
 * Compact rows of finished courses
 * @type {Record<string, string>}
 */

export const DONE_COURSES = {
  root: 'flex flex-col gap-2',
  photo: 'relative size-10 shrink-0 overflow-hidden rounded-[var(--radius-md)]',
  image: 'size-full object-cover',
  body: 'flex min-w-0 flex-1 flex-col',
  name: 'truncate text-sm font-bold',
  meta: 'truncate text-xs text-[var(--color-ink-subtle)]',
  check: 'size-5 shrink-0 text-[var(--color-success)]',
} as const

/**
 * Pick list of the derank dialog
 * @type {Record<string, string>}
 */

export const DERANK_PICKER = {
  list: 'flex max-h-80 flex-col gap-1 overflow-y-auto',
  row: 'flex w-full items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-left transition-colors hover:bg-[var(--color-hover)]',
  rowOn: 'bg-[var(--color-surface-sunken)]',
  name: 'min-w-0 flex-1 truncate text-sm font-bold',
  mark: 'h-4 w-4 shrink-0 text-[var(--color-danger)]',
} as const
