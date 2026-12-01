/**
 * Section and panel styles
 * @type {Record<string, string>}
 */

export const SECTION_STYLES = {
  wrapper: 'flex flex-col gap-3',
  header: 'flex flex-wrap items-end justify-between gap-3',
  heading: 'flex items-center gap-3',
  title: 'text-2xl font-bold tracking-tight',
  actions: 'flex shrink-0 flex-wrap items-center gap-2',
  panel: 'rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface',
  panelPadded: 'p-4 sm:p-6',
  // Visible box
  panelRaised: 'p-4 shadow-[var(--shadow-sm)] sm:p-6',
  // Greyer well inside a box
  well: 'rounded-[var(--radius-lg)] bg-[var(--color-surface-sunken)] p-4',
  wellTitle: 'mt-6 mb-2 text-xs font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
} as const

/**
 * Folding panel styles
 * @type {Record<string, string>}
 */

export const COLLAPSIBLE_PANEL = {
  frame: 'flex flex-col',
  head: 'flex items-center gap-2',
  toggle:
    'flex min-w-0 flex-1 items-center gap-2 rounded-[var(--radius-md)] py-1.5 text-left transition-colors hover:text-[var(--color-ink)]',
  icon: 'h-4 w-4 shrink-0',
  title: 'truncate text-sm font-bold tracking-wide uppercase',
  // Mono marker
  count: 'font-[family-name:var(--font-mono)] text-xs text-[var(--color-ink-subtle)] tabular-nums',
  chevron: 'ml-auto h-4 w-4 shrink-0 transition-transform motion-reduce:transition-none',
  chevronOpen: 'rotate-0',
  chevronShut: '-rotate-90',
  actions: 'flex shrink-0 items-center gap-1',
  body: 'pt-3',
} as const
