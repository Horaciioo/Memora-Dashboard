import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Marsha Bot handbook: a search, the families, one quiet row per command opening on demand
 * @type {Record<string, string>}
 */

export const MARSHA_GUIDE = {
  // Families, list and detail side by side from xl, the detail under the list before
  page: 'mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start xl:grid-cols-[15rem_20.5rem_minmax(0,1fr)]',
  nav: 'flex flex-col gap-5 lg:row-span-2 xl:row-span-1',
  // Scrolled to when a command is picked below xl
  detailHost: 'scroll-mt-16 min-w-0',
  search: 'h-11',
  navList: 'flex flex-col gap-1',
  navItem:
    'flex w-full items-center gap-3 rounded-[var(--radius-lg)] border border-transparent px-3.5 py-2.5 text-left text-body font-semibold transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  navItemOn:
    'border-[var(--color-brand-200)] bg-[var(--color-brand-50)] font-bold hover:bg-[var(--color-brand-50)]',
  navIcon: 'h-5 w-5 shrink-0 text-[var(--color-ink-subtle)]',
  navIconOn: 'text-[var(--color-ink)]',
  navFoot: 'flex flex-col gap-3 border-t border-[var(--color-border)] pt-5',
  // Middle column
  column: 'flex flex-col gap-0.5',
  lead: 'px-4 pb-3 text-sm leading-relaxed text-[var(--color-ink-subtle)]',
  group: `px-4 pt-4 pb-1.5 ${PROPERTY_LABEL}`,
  item: 'rounded-[var(--radius-lg)] border border-transparent px-4 py-3 text-left transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  itemOn:
    'border-[var(--color-border-strong)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-sm)] hover:bg-[var(--color-surface-raised)]',
  itemName: 'block font-[family-name:var(--font-mono)] text-body font-bold',
  itemText: 'mt-0.5 block text-caption leading-snug text-[var(--color-ink-subtle)]',
  empty: 'px-4 py-10 text-center text-sm text-[var(--color-ink-subtle)] italic',
  // Detail of the one picked
  detail:
    'surface-enter flex min-w-0 flex-col gap-7 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface p-6 sm:p-8',
  detailHead: 'flex items-center gap-4',
  detailName:
    'min-w-0 flex-1 truncate font-[family-name:var(--font-mono)] text-4xl font-bold tracking-tight',
  detailTitle: 'min-w-0 flex-1 text-3xl leading-tight font-bold tracking-tight text-balance',
  summary: 'text-lg leading-relaxed',
  block: 'flex flex-col gap-2.5',
  label: PROPERTY_LABEL,
  code: 'flex items-center gap-3 rounded-[var(--radius-lg)] bg-[var(--color-ink)] py-3 pr-2 pl-5 font-[family-name:var(--font-mono)] text-body text-[var(--color-background)]',
  codeText: 'min-w-0 flex-1 break-words',
  codeWord: 'text-[var(--color-brand-300)]',
  args: 'grid grid-cols-1 gap-x-5 gap-y-4 border-t border-[var(--color-border)] pt-4 sm:grid-cols-[9.5rem_minmax(0,1fr)]',
  argName: 'font-[family-name:var(--font-mono)] text-sm font-bold break-words',
  argKind:
    'mt-0.5 block font-[family-name:var(--font-sans)] text-micro font-bold tracking-wide uppercase',
  argRequired: 'text-[var(--color-brand-800)]',
  argOptional: 'text-[var(--color-ink-subtle)]',
  argText: 'text-body leading-relaxed text-[var(--color-ink-subtle)]',
  example:
    'flex items-start gap-3 rounded-[var(--radius-lg)] bg-[var(--discord-background)] py-3.5 pr-2 pl-4 text-body leading-snug text-[var(--discord-text)]',
  exampleBody: 'min-w-0 flex-1',
  exampleHead: 'flex items-center gap-2',
  exampleAuthor: 'font-semibold text-[var(--discord-heading)]',
  exampleTime: 'text-micro text-[var(--discord-muted)]',
  exampleLine: 'mt-0.5 break-words',
  mention: 'rounded-[3px] bg-[var(--discord-mention)] px-1 text-[var(--discord-mention-text)]',
  exampleCopy: 'text-[var(--discord-muted)] hover:text-[var(--discord-heading)]',
  notes:
    'flex flex-col divide-y divide-[var(--color-border)] border-t border-[var(--color-border)] text-body leading-relaxed',
  note: 'py-3',
  resources: 'flex flex-wrap gap-2 border-t border-[var(--color-border)] pt-5',
} as const
