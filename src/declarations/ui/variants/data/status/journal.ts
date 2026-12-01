/**
 * Journal styles
 * @type {Record<string, string>}
 */

export const JOURNAL_STYLES = {
  list: 'flex flex-col gap-3',
  item: 'flex flex-col gap-3',
  entry: 'flex gap-3',
  body: 'flex min-w-0 flex-1 flex-col gap-1',
  head: 'flex flex-wrap items-center gap-2',
  tick: 'h-3 w-px shrink-0 bg-[var(--color-border-strong)]',
  moment: 'text-xs tabular-nums text-[var(--color-ink-subtle)]',
  sentence: 'text-sm text-[var(--color-ink)]',
  verb: 'font-bold',
  // What the entry is about
  subject: 'flex min-w-0 flex-wrap items-center gap-1.5 text-xs text-[var(--color-ink-muted)]',
  subjectLogo: 'size-3.5 shrink-0',
  // Glyph leading the line
  glyph: 'mt-0.5 size-5 shrink-0',
  // Short rule set under the glyph
  separator: 'ml-8 h-px w-10 bg-[var(--color-border)]',
  // Compact box under the sentence
  box: 'mt-1 flex flex-col gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-sunken)] px-3 py-2 text-xs text-[var(--color-ink-muted)]',
  boxError: 'border-[var(--color-danger)] bg-[var(--color-danger-soft)]',
  line: 'flex min-w-0 flex-wrap items-baseline gap-x-1.5',
  lineLabel: 'font-bold uppercase text-[var(--color-ink-subtle)]',
  lineBefore: 'truncate text-[var(--color-ink-subtle)] line-through',
  lineAfter: 'truncate text-[var(--color-ink)]',
  errorMessage: 'line-clamp-1 break-words text-[var(--color-ink)]',
  more: 'text-[var(--color-ink-subtle)]',
  trace:
    'max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-[var(--color-surface-sunken)] p-3 text-xs text-[var(--color-ink-muted)]',
  dialogBody: 'flex flex-col gap-3',
} as const

/**
 * Horizontal timeline styles
 * @type {Record<string, string>}
 */

export const HORIZONTAL_TIMELINE_STYLES = {
  row: 'flex items-start',
  step: 'flex flex-1 flex-col items-center gap-2 text-center last:flex-none',
  dot: 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2',
  dotDone:
    'border-[var(--color-brand-600)] bg-[var(--color-brand-600)] text-[var(--color-on-brand)]',
  dotCurrent:
    'border-[var(--color-brand-600)] bg-[var(--color-surface-raised)] text-[var(--color-ink-accent)]',
  dotIdle:
    'border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] text-[var(--color-ink-subtle)]',
  dotLate: 'border-[var(--color-danger)] bg-[var(--color-danger-soft)] text-[var(--color-danger)]',
  icon: 'h-4 w-4',
  connector: 'mt-4 h-0.5 flex-1',
  connectorDone: 'bg-[var(--color-brand-600)]',
  connectorIdle: 'bg-[var(--color-border)]',
  connectorLate: 'bg-[var(--color-danger)]',
  labelDone: 'text-[var(--color-ink)]',
  labelIdle: 'text-[var(--color-ink-subtle)]',
  label: 'max-w-24 text-xs font-medium',
} as const

/**
 * Admin journal styles
 * @type {Record<string, string>}
 */

export const JOURNAL_TABLE_STYLES = {
  filters: 'flex flex-wrap items-center gap-2',
  search: 'min-w-56 flex-1',
  select: 'w-48',
  list: 'flex flex-col',
  head: 'hidden grid-cols-[11rem_6rem_12rem_10rem_1fr] gap-3 border-b border-[var(--color-border)] px-4 py-2 text-xs font-bold uppercase text-[var(--color-ink-subtle)] lg:grid',
  row: 'border-b border-[var(--color-border)] last:border-b-0',
  summary:
    'grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-1 px-4 py-2.5 text-sm hover:bg-[var(--color-hover)] lg:grid-cols-[11rem_6rem_12rem_10rem_1fr]',
  moment: 'text-xs tabular-nums text-[var(--color-ink-subtle)]',
  cell: 'min-w-0 truncate text-[var(--color-ink)]',
  muted: 'min-w-0 truncate text-[var(--color-ink-subtle)]',
  detail:
    'flex flex-col gap-2 border-t border-dashed border-[var(--color-border)] bg-[var(--color-surface-sunken)] px-4 py-3 text-xs',
  facts: 'grid grid-cols-[7rem_1fr] gap-x-3 gap-y-1',
  factLabel: 'font-bold uppercase text-[var(--color-ink-subtle)]',
  factValue: 'min-w-0 break-words text-[var(--color-ink)]',
} as const
