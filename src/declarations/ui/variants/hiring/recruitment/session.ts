import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Session tiles of the academy and the recruitments
 * @type {Record<string, string>}
 */

export const SESSION_TILE = {
  root: 'flex flex-col gap-10',
  group: 'flex flex-col gap-4',
  // Colour only says the state
  groupTitle: `accent-text ${PROPERTY_LABEL}`,
  grid: 'flex flex-col gap-3',
  tile: 'group relative flex min-h-28 cursor-pointer items-center gap-5 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface p-5 text-left transition-[background-color,box-shadow] hover:bg-[var(--color-hover)] hover:shadow-[var(--shadow-sm)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] sm:px-7',
  muted: 'opacity-60',
  glyph: 'size-14 shrink-0',
  body: 'flex min-w-0 flex-1 flex-col gap-1',
  title: 'truncate text-xl leading-tight font-bold tracking-tight',
  meta: 'truncate text-sm text-[var(--color-ink-subtle)]',
} as const

/**
 * Interview calendar of a session
 * @type {Record<string, string>}
 */

export const INTERVIEW_AGENDA = {
  root: 'flex flex-col gap-8',
  bar: 'flex flex-wrap items-end justify-between gap-3',
  periodField: 'flex flex-col gap-3',
  periodNav: 'flex items-center gap-1.5',
  periodPicker: 'w-72 max-w-full',
  picture: 'overflow-x-auto rounded-[var(--radius-md)] border border-[var(--color-border)]',
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
  actions: 'flex flex-wrap gap-3',
} as const
