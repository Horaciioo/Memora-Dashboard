import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Sanctions panel at hand
 * @type {Record<string, string>}
 */

export const MODVIEW_SANCTIONS = {
  // Two boxes: sanctions, then Surveillance
  column: 'flex min-h-0 w-full shrink-0 flex-col lg:w-[var(--modview-side,18rem)]',
  root: 'flex min-h-0 flex-col overflow-hidden rounded-[var(--radius-sm)] bg-[var(--twitch-background)]',
  toggle:
    'bg-[var(--twitch-head)] px-3 py-2 text-sm font-bold tracking-tight text-[var(--color-ink-accent)]',
  body: 'min-h-0 flex-1 overflow-y-auto p-3',
  // Offences above, sanctions history below
  top: 'min-h-0 flex-1 overflow-y-auto p-3',
  bottom: 'flex min-h-0 flex-col',
  bottomTitle:
    'bg-[var(--twitch-head)] px-3 py-2 text-sm font-bold tracking-tight text-[var(--color-ink-accent)]',
  bottomBody: 'flex min-h-0 flex-1 flex-col overflow-y-auto',
  suggestion: 'my-3 flex flex-col gap-3',
  level: 'mb-3 flex items-center gap-2 text-xs font-bold tracking-wide uppercase',
  group: 'mb-4 flex flex-col gap-1.5',
  groupTitle: `${PROPERTY_LABEL} text-[var(--accent)]`,
  offense:
    'relative flex w-full flex-col gap-1 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] px-3 py-2 pl-4 text-left transition-colors hover:border-[var(--color-border-strong)]',
  offenseOpen: 'border-[var(--color-brand-600)]',
  offenseRule: 'absolute inset-y-0 left-0 w-1 bg-[var(--accent)]',
  offenseName: 'text-sm font-bold tracking-tight',
  measures: 'flex flex-wrap gap-1',
  measure: 'rounded-[var(--radius-sm)] px-1.5 py-0.5 text-micro font-bold',
  detail: 'flex flex-col gap-2 px-1 pt-2 pb-1',
  condition: 'text-xs text-[var(--color-ink-subtle)]',
  apply: 'w-full',
  hint: 'text-xs text-[var(--color-ink-subtle)] italic',
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
  // Second version: centred level, search, glyph tabs, then text boxes
  head: 'mb-3 flex items-center gap-2',
  headGlyph: 'size-7 shrink-0',
  search:
    'min-w-0 flex-1 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-sm outline-none focus:border-[var(--color-ink-subtle)]',
  list: 'flex flex-col gap-2',
  title:
    'w-full cursor-pointer rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-2 text-left text-sm font-bold transition-colors hover:bg-[color-mix(in_oklab,var(--color-ink)_10%,var(--color-surface-raised))]',
  titleOn: 'bg-[color-mix(in_oklab,var(--color-ink)_16%,var(--color-surface-raised))]',
  rail: 'surface-enter flex min-h-0 w-72 shrink-0 flex-col gap-2 overflow-y-auto rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-3 shadow-[var(--shadow-md)]',
  railHead: 'flex items-start justify-between gap-2',
  rung: 'text-xs text-[var(--color-ink-subtle)]',
  rungDone: 'text-xs text-[var(--color-ink-subtle)] line-through opacity-60',
  rungNext: 'text-xs font-bold text-[var(--color-ink)]',
  actions: 'flex flex-wrap gap-1.5 pt-1',
} as const

// Share the offences keep when the history is dragged
export const MODVIEW_SANCTIONS_SPLIT = { min: 0.2, max: 0.8 } as const
