import { FIELD } from '@/declarations/ui/variants/pages/shared'

/**
 * Private space index and trash
 * @type {Record<string, string>}
 */

export const PAGES_HOME_STYLES = {
  column: 'mx-auto flex w-full max-w-3xl flex-col gap-8',
  intro: 'flex flex-col gap-4',
  lead: 'text-body text-[var(--color-ink-subtle)]',
  search: FIELD,
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
  templates: 'grid grid-cols-1 gap-3 sm:grid-cols-2',
  template:
    'flex h-full w-full cursor-pointer flex-col items-start gap-1 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface p-4 text-left transition-[border-color,box-shadow] duration-[var(--motion-duration-base)] hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  templateIcon: 'text-2xl leading-none',
  templateLabel: 'pt-1 text-sm font-semibold text-[var(--color-ink)]',
  templateHint: 'text-xs text-[var(--color-ink-subtle)]',
  list: 'flex flex-col gap-1',
  row: 'flex min-h-12 items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  rowEmoji: 'w-6 shrink-0 text-center text-lg leading-none',
  rowGlyph: 'size-5 shrink-0 text-[var(--color-ink-subtle)]',
  rowBody: 'flex min-w-0 flex-1 flex-col',
  rowTitle: 'truncate text-sm font-medium text-[var(--color-ink)]',
  rowHint: 'line-clamp-2 text-xs text-[var(--color-ink-subtle)]',
  rowDate: 'shrink-0 text-xs text-[var(--color-ink-subtle)]',
  trashLink:
    'self-start text-sm font-semibold text-[var(--color-ink-subtle)] underline-offset-4 hover:text-[var(--color-ink)] hover:underline',
  trashRow:
    'flex flex-wrap items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] card-surface px-3 py-2',
} as const

/**
 * Developer registry of pages
 * @type {Record<string, string>}
 */

export const PAGE_REGISTRY_STYLES = {
  column: 'flex flex-col gap-4',
  sealed: 'text-sm text-[var(--color-ink-subtle)]',
  toolbar: 'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
  search: `${FIELD} sm:max-w-xs`,
  page: 'flex min-w-0 flex-col',
  title: 'truncate font-medium text-[var(--color-ink)]',
  hint: 'text-xs text-[var(--color-ink-subtle)] italic',
  owner: 'inline-flex items-center gap-2 whitespace-nowrap',
  access: 'flex flex-col gap-0.5 text-xs',
} as const
