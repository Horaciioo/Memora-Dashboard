import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Moderation view of a member's file
 * @type {Record<string, string>}
 */

export const MEMBER_MODERATION = {
  stack: 'flex flex-col gap-6',
  switch: 'flex justify-center',
  stats:
    'grid grid-cols-1 divide-y divide-[var(--color-border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0',
  stat: 'flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:px-6 sm:py-0 sm:first:pl-0 sm:last:pr-0',
  statLabel: PROPERTY_LABEL,
  statValue: 'text-2xl font-bold tracking-tight tabular-nums',
  list: 'flex flex-col',
  item: 'border-t border-[var(--color-border)] first:border-t-0',
  row: 'flex w-full flex-wrap items-center gap-x-4 gap-y-1 rounded-[var(--radius-md)] px-2 py-3 text-left transition-colors hover:bg-[var(--color-hover)]',
  rowAvatar: 'relative shrink-0',
  rowPlatform:
    'absolute -right-1 -bottom-1 size-5 rounded-full bg-[var(--color-surface)] p-0.5 ring-2 ring-[var(--color-surface)]',
  rowMain: 'flex min-w-0 flex-1 flex-col',
  rowTitle: 'font-semibold',
  rowMeta: 'text-sm text-[var(--color-ink-subtle)]',
  rowDate: 'text-sm text-[var(--color-ink-subtle)]',
  rowTime: 'text-sm tabular-nums',
  rowTimeValue: 'font-bold',
  details: 'course-erase-in flex flex-col gap-3 px-2 pb-4',
  detailsLink: 'self-start text-sm font-semibold text-[var(--color-ink-accent)] hover:underline',
} as const

/**
 * Roll-call board of a live: three columns
 * @type {Record<string, string>}
 */

export const LIVE_ROSTER = {
  root: 'flex w-full flex-col gap-4',
  head: 'flex flex-wrap items-baseline justify-between gap-2',
  title: PROPERTY_LABEL,
  columns: 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-3',
  column:
    'flex min-h-28 min-w-0 flex-col gap-2 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] p-3 transition-colors',
  columnOver: 'border-[var(--color-border-strong)] bg-[var(--color-hover)]',
  columnHead: 'flex min-w-0 items-center gap-2 text-xs font-bold tracking-wide uppercase',
  columnGlyph: 'h-4 w-4 shrink-0',
  columnEmpty: 'text-xs text-[var(--color-ink-subtle)] italic',
  person:
    'flex w-full min-w-0 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-2 py-1.5 text-sm font-semibold',
  personPrivate: 'justify-center p-1.5',
  personAvatar: 'ring-2 ring-[var(--color-surface-raised)]',
  name: 'min-w-0 truncate',
  personMovable: 'cursor-grab active:cursor-grabbing',
  personDragged: 'opacity-40',
  junior: 'ml-auto text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  toggle: 'self-start',
} as const
