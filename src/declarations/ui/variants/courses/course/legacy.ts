/**
 * Legacy pages
 * @type {Record<string, string>}
 */

export const LEGACY_BOARD = {
  page: 'mx-auto flex w-full max-w-5xl flex-col gap-8',
  list: 'flex flex-col',
  empty: 'px-1 text-[var(--color-ink-subtle)] italic',
  row: 'group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 rounded-[var(--radius-lg)] border-t border-[var(--color-border)] px-3 py-4 transition-colors first:border-t-0 hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] md:grid-cols-[auto_minmax(0,1fr)_16rem_9rem]',
  person: 'flex min-w-0 flex-col',
  name: 'truncate text-lg font-bold tracking-tight',
  meta: 'truncate text-sm text-[var(--color-ink-subtle)]',
  score: 'col-span-2 flex items-center gap-3 md:col-span-1',
  scoreTrack: 'relative h-2.5 flex-1 rounded-full bg-[var(--color-border)]',
  scoreFill: 'absolute inset-y-0 left-0 rounded-full bg-[var(--color-brand-600)]',
  scoreFillDone: 'bg-[var(--color-success)]',
  scoreMark: 'absolute -inset-y-1 border-l-2 border-[var(--color-ink)]',
  scoreFigure: 'w-14 shrink-0 text-right text-sm font-bold tabular-nums',
  status: 'col-span-2 text-sm font-semibold md:col-span-1 md:text-right',
} as const

/**
 * One track opened: a gauge of the points beside the modules
 * @type {Record<string, string>}
 */

export const LEGACY_TRACK = {
  page: 'mx-auto grid grid-cols-1 w-full max-w-6xl gap-10 lg:grid-cols-[27.5rem_minmax(0,1fr)] lg:items-start',
  summary:
    'flex flex-col gap-6 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface p-7 lg:sticky lg:top-4',
  person: 'flex items-center gap-4',
  name: 'text-2xl leading-tight font-bold tracking-tight',
  trade: 'text-sm text-[var(--color-ink-subtle)]',
  statusClosed: 'text-sm font-semibold',
  gauge: 'w-full',
  gaugeTrack: 'stroke-[var(--color-border)]',
  gaugeFill:
    'stroke-[var(--color-brand-600)] transition-[stroke-dasharray] duration-[var(--motion-duration-celebrate)] ease-out',
  gaugeFillDone: 'stroke-[var(--color-success)]',
  gaugeMark: 'stroke-[var(--color-ink)]',
  gaugeFigure: 'fill-[var(--color-ink)] text-8xl font-bold tracking-tight',
  gaugeUnit: 'fill-[var(--color-ink-subtle)] text-body font-semibold',
  gaugeNumber: 'fill-[var(--color-ink-subtle)] text-xs font-bold',
  gaugeThreshold: 'fill-[var(--color-ink)] text-caption font-bold',
  facts: 'flex flex-col border-t border-[var(--color-border)]',
  fact: 'flex items-center gap-3 border-b border-[var(--color-border)] py-3.5 text-body last:border-b-0',
  factIcon: 'h-[18px] w-[18px] shrink-0 text-[var(--color-ink-accent)]',
  factLabel: 'flex-1 text-[var(--color-ink-subtle)]',
  factValue: 'font-bold tabular-nums',
  actions: 'flex flex-col gap-2.5',
  modules: 'flex flex-col gap-5',
  module:
    'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface p-6',
  moduleHead: 'flex min-w-0 items-center gap-2.5',
  moduleName: 'text-xl leading-tight font-bold tracking-tight',
  moduleCheck: 'h-5 w-5 shrink-0 text-[var(--color-success)]',
  moduleScore: 'flex items-baseline gap-1.5 justify-self-end',
  scoreFigure: 'text-4xl leading-none font-bold tabular-nums',
  scoreMax: 'text-caption font-bold text-[var(--color-ink-subtle)]',
  bar: 'relative col-span-2 mt-2 mb-5 h-2.5 rounded-full bg-[var(--color-border)]',
  barFill: 'absolute inset-y-0 left-0 rounded-full bg-[var(--color-brand-600)]',
  barDone: 'bg-[var(--color-success)]',
  barMark: 'absolute -inset-y-1 border-l-2 border-[var(--color-ink)]',
  barMarkLabel:
    'absolute top-5 -translate-x-1/2 text-micro font-bold tracking-wide whitespace-nowrap text-[var(--color-ink-subtle)] uppercase',
  moduleMeta: 'text-sm text-[var(--color-ink-subtle)]',
} as const
