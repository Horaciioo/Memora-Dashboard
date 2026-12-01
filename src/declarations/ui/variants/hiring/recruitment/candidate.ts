/**
 * Candidate cards of a session
 * @type {Record<string, string>}
 */

export const CANDIDATE_CARD = {
  body: 'flex min-w-0 flex-1 flex-col gap-0.5',
  name: 'truncate font-bold tracking-tight',
  meta: 'truncate text-xs text-[var(--color-ink-subtle)]',
  metaEmpty: 'truncate pr-[0.2em] text-xs text-[var(--color-ink-subtle)] italic',
} as const

/**
 * Glossary
 * @type {Record<string, string>}
 */

export const GLOSSARY_STYLES = {
  page: 'mx-auto flex w-full max-w-4xl flex-col gap-6',
  search: 'h-12 text-base',
  list: 'flex flex-col divide-y divide-[var(--color-border)] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface shadow-[var(--shadow-sm)]',
  row: 'grid grid-cols-1 gap-1 px-6 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6',
  term: 'font-bold tracking-tight',
  definition: 'text-sm leading-relaxed text-[var(--color-ink-subtle)]',
  empty: 'py-10 text-center text-sm text-[var(--color-ink-subtle)] italic',
} as const

/**
 * Candidate file: its body, its corner timeline
 * @type {Record<string, string>}
 */

export const CANDIDATE_FILE = {
  layout: 'grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_15rem]',
  body: 'flex min-w-0 flex-col gap-8',
  corner: 'lg:sticky lg:top-6 lg:order-last lg:self-start',
  observe:
    'inline-flex cursor-pointer items-center gap-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50',
  observeOn: 'text-[var(--color-ink-accent)]',
  observeOff: 'text-[var(--color-ink-subtle)]',
  observeGlyph: 'size-5',
} as const

/**
 * Compact identity rail of a candidate
 * @type {Record<string, string>}
 */

export const CANDIDATE_RAIL = {
  head: 'flex items-center gap-3 px-4 pt-3 text-left md:flex-col md:gap-1 md:pt-3 md:text-center',
  portrait: 'md:h-14 md:w-14 md:text-lg',
  // Name over its identifier
  identity: 'flex min-w-0 flex-col items-start gap-1 md:items-center',
  name: 'text-lg font-bold tracking-tight break-words',
  // Barred candidate, the name turns red with a small alert raised beside it
  nameBanned: 'text-[var(--color-danger)]',
  nameLine: 'flex items-start gap-1',
  alert: 'size-3.5 shrink-0 text-[var(--color-danger)]',
  // Red box, no outline
  notice:
    'flex items-start gap-3 rounded-[var(--radius-md)] bg-[var(--color-danger-soft)] p-3 text-sm font-semibold text-[var(--color-danger)]',
  noticeGlyph: 'mt-0.5 size-4 shrink-0',
  back: 'absolute top-1/2 left-0 hidden -translate-y-1/2 cursor-pointer items-center md:flex gap-2 py-2 lg:w-[21rem] lg:justify-center text-sm font-semibold text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  // Under the tabs on a phone
  backInline:
    '-mb-4 flex cursor-pointer items-center gap-2 self-center py-1 text-sm font-semibold text-[var(--color-ink-subtle)] md:hidden',
} as const
