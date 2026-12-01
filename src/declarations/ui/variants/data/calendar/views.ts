/**
 * Planning styles
 * @type {Record<string, string>}
 */

export const CALENDAR_AGENDA = {
  list: 'flex flex-col divide-y divide-[var(--color-border)] rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface px-3 sm:px-5',
  empty: 'py-16 text-center text-sm text-[var(--color-ink-subtle)]',
  day: 'grid grid-cols-1 gap-2 py-4 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4 sm:py-5',
  head: 'flex items-start gap-3',
  number:
    'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg font-bold tabular-nums',
  numberToday: 'bg-[var(--color-brand-600)] text-[var(--color-on-brand)]',
  weekday:
    'flex flex-col pt-0.5 text-micro leading-tight font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  month: 'font-semibold normal-case first-letter:uppercase',
  rows: 'flex flex-col',
  // Home planning row, flush to the sheet
  row: 'ml-0 w-full text-left',
  rowSelected: 'ring-2 ring-[var(--color-pick)] ring-inset',
  time: 'shrink-0 text-xs font-bold tabular-nums text-[var(--color-ink)]',
} as const

/**
 * Mobile calendar header and month styles
 * @type {Record<string, string>}
 */

export const CALENDAR_MOBILE = {
  bar: 'flex flex-col gap-3 pb-3 md:hidden',
  row: 'flex items-center gap-2',
  steps: 'flex shrink-0 items-center',
  title: 'min-w-0 flex-1 truncate text-lg font-bold tracking-tight sm:text-2xl',
  views:
    'absolute top-full right-0 z-40 mt-1 flex w-52 flex-col divide-y divide-[var(--color-border)] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-lg)]',
  view: 'flex min-h-11 items-center px-4 text-left text-sm font-medium transition-colors hover:bg-[var(--color-hover)]',
  viewActive: 'text-[var(--color-ink-accent)] font-bold',
  scrim: 'fixed inset-0 z-30',
  // Week of a phone month: bars of the periods lie under the day numbers
  lanes: 'pointer-events-none absolute inset-x-0 top-7 z-[3] grid auto-rows-5 gap-y-0.5 md:hidden',
  lane: 'pointer-events-auto chip-solid truncate px-1 text-left text-micro font-semibold leading-5',
  laneOpens: 'ml-0.5 rounded-l-[var(--radius-sm)]',
  laneCloses: 'mr-0.5 rounded-r-[var(--radius-sm)]',
  // Gap kept under the day number for the bars of the week
  laneSpacer: 'shrink-0 md:hidden',
  // Sheet of a touched day
  sheetTitle: 'text-lg font-bold first-letter:uppercase',
  sheetBody: 'flex flex-col gap-4',
  sheetAdd: 'w-full',
  // One dot per entry of a day, wrapped under its number
  dots: 'flex flex-wrap justify-center gap-1 px-0.5',
  dot: 'size-2 rounded-full bg-[var(--accent-mobile)]',
  // Dots standing for the entries that do not fit
  overflow: 'text-center text-xs leading-none tracking-widest text-[var(--color-ink-subtle)]',
} as const
