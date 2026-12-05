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
 * Compact identity rail of a candidate
 * @type {Record<string, string>}
 */

export const CANDIDATE_RAIL = {
  portrait: 'md:h-14 md:w-14 md:text-lg',
  // Barred candidate
  nameBanned: 'text-[var(--color-danger)]',
  nameLine: 'flex items-start gap-1',
  alert: 'size-3.5 shrink-0 text-[var(--color-danger)]',
  // Red box
  notice:
    'flex items-start gap-3 rounded-[var(--radius-md)] bg-[var(--color-danger-soft)] p-3 text-sm font-semibold text-[var(--color-danger)]',
  noticeGlyph: 'mt-0.5 size-4 shrink-0',
} as const
