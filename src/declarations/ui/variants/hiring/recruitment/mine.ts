/**
 * Figures of the Moi tab
 * @type {Record<string, string>}
 */

export const MY_STATS = {
  title: 'text-2xl font-bold tracking-tight',
  grid: 'grid grid-cols-1 gap-4 md:grid-cols-2',
  card: 'flex min-h-72 min-w-0 flex-col gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface p-5 shadow-[var(--shadow-sm)]',
  cardTitle: 'text-lg font-bold tracking-tight',
  sentence: 'text-sm text-[var(--color-ink-subtle)]/80',
  person: 'inline-flex items-center gap-1.5 align-middle',
  figure: 'font-semibold text-[var(--color-ink)]',
  figureSuccess: 'font-semibold text-[var(--color-success)]',
  figureDanger: 'font-semibold text-[var(--color-danger)]',
  divider: 'h-px w-full shrink-0 bg-[var(--color-border)]',
  chart: 'flex flex-1 flex-col gap-2',
  plot: 'relative h-40 pr-8',
  gridline: 'absolute right-8 left-0 border-t border-[var(--color-border)]/70',
  baseline: 'absolute right-8 left-0 border-t border-[var(--color-border-strong)]',
  tick: 'absolute -right-8 w-7 -translate-y-1/2 text-right text-micro tabular-nums text-[var(--color-ink-subtle)]/80',
  columns: 'group/plot absolute inset-y-0 right-8 left-0 grid grid-flow-col auto-cols-fr',
  column:
    'group/col relative flex h-full items-end justify-center transition-opacity duration-150 group-hover/plot:opacity-35 hover:opacity-100!',
  barPlace: 'relative flex w-full max-w-3.5 justify-center',
  barStack:
    'flex size-full flex-col-reverse gap-0.5 overflow-hidden rounded-t-full rounded-b-[0.2rem]',
  bar: 'w-full min-h-1',
  barValue:
    'pointer-events-none absolute bottom-full mb-1.5 rounded-md bg-[var(--color-ink)] px-1.5 py-0.5 text-micro font-semibold tabular-nums text-[var(--color-surface)] opacity-0 transition-opacity group-hover/col:opacity-100',
  barValueLatest: 'opacity-100 group-hover/plot:opacity-0 group-hover/col:opacity-100!',
  areaSvg: 'absolute inset-y-0 right-8 left-0 h-full w-[calc(100%-2rem)] overflow-visible',
  areaDot:
    'group/dot absolute size-2.5 -translate-y-1/2 rounded-full border-2 bg-[var(--color-surface-raised)] transition-transform hover:scale-125',
  rows: 'flex flex-1 flex-col justify-center gap-2',
  row: 'flex items-center gap-3',
  rowLabel: 'w-14 shrink-0 text-micro font-medium tabular-nums text-[var(--color-ink-subtle)]',
  rowTrack: 'h-3 min-w-0 flex-1 overflow-hidden rounded-full bg-[var(--color-border)]/50',
  rowFill: 'block h-full min-w-3 rounded-full',
  rowValue: 'w-12 shrink-0 text-right text-xs font-semibold tabular-nums',
  splitHalfUp: 'flex h-1/2 w-full max-w-3.5 items-end',
  splitHalfDown: 'absolute top-1/2 flex h-1/2 w-full max-w-3.5 items-start',
  splitUp: 'w-full min-h-1 rounded-t-full rounded-b-[0.2rem]',
  splitDown: 'w-full min-h-1 rounded-b-full rounded-t-[0.2rem]',
  axis: 'grid grid-flow-col auto-cols-fr pr-8',
  barLabel:
    'whitespace-nowrap text-center text-micro font-medium tabular-nums text-[var(--color-ink-subtle)]',
  empty:
    'flex flex-1 flex-col items-center justify-center gap-2 text-sm italic text-[var(--color-ink-subtle)]',
  duo: 'flex flex-1 flex-col items-center justify-end gap-1',
  duoStack: 'flex items-center -space-x-1.5',
  duoColumn: 'w-6 rounded-t-full bg-[var(--color-brand-500)]',
  duoSessions: 'text-xs text-[var(--color-ink-subtle)]/80',
  // Small beside the day on a phone
  ringsSvg: 'size-24 shrink-0 rotate-90 md:size-40 lg:size-64',
} as const

/**
 * Day agenda of the Me tab
 * @type {Record<string, string>}
 */

export const MY_DAY = {
  list: 'flex flex-col divide-y divide-[var(--color-border)]',
  slot: 'flex w-full cursor-pointer items-center gap-3 rounded-[var(--radius-md)] px-2 py-3 text-left transition-colors hover:bg-[var(--color-hover)]',
  done: 'text-[var(--color-ink-subtle)] line-through',
  clock: 'w-12 shrink-0 text-sm font-bold tabular-nums',
  name: 'min-w-0 flex-1 truncate font-semibold',
  empty: 'text-sm italic text-[var(--color-ink-subtle)]',
  row: 'grid grid-cols-[minmax(0,1fr)_auto] items-stretch gap-3 md:gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]',
  // Spacer takes the height of a title
  ringsColumn: 'flex flex-col gap-3',
  ringsSpacer: 'invisible hidden text-2xl font-bold tracking-tight select-none lg:block',
  ringsBody: 'flex flex-1 items-center justify-center',
} as const
