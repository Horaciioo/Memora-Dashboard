import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Livecon page
 * @type {Record<string, string>}
 */

export const LIVE_BOARD = {
  wrapper: 'mx-auto flex w-full max-w-6xl flex-col gap-6 sm:gap-10',
  list: 'flex flex-col gap-6',
  group: 'flex flex-col gap-4',
  groupTitle: `${PROPERTY_LABEL} px-1`,
  tiles: 'grid grid-cols-1 gap-6',
  dotPulse: 'live-pulse h-3 w-3',
  // Coordinator and times on one line
  facts: 'flex flex-wrap items-center gap-x-6 gap-y-4 border-y border-[var(--color-border)] py-4',
  fact: 'flex min-w-0 flex-col gap-0.5',
  factDivider: 'hidden h-10 w-px bg-[var(--color-border)] sm:block',
  factArrow: 'hidden h-6 w-58 shrink-0 text-[var(--color-ink-subtle)] sm:block',
  factLabel: PROPERTY_LABEL,
  factClock: 'text-2xl leading-none font-bold tracking-tight tabular-nums',
  factClockLive: 'text-[var(--color-danger)]',
  factDay: 'text-xs font-semibold text-[var(--color-ink-subtle)] first-letter:uppercase',
  coordinator: 'flex items-center gap-3',
  coordinatorPortrait: 'relative shrink-0',
  coordinatorBadge:
    'absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-surface-raised)] shadow-[var(--shadow-sm)]',
  coordinatorGlyph: 'h-4 w-4',
  coordinatorName: 'truncate text-lg leading-tight font-bold tracking-tight',
  coordinatorEmpty: 'text-sm text-[var(--color-ink-subtle)] italic',
  // Buttons side by side with dividers
  actions: 'flex flex-wrap items-center gap-x-1 gap-y-2',
  actionDivider: 'h-5 w-px shrink-0 bg-[var(--color-border-strong)]',
  confirm: 'w-full text-xs text-[var(--color-ink-subtle)]',
} as const

/**
 * Live entry on the rail
 * @type {Record<string, string>}
 */

export const LIVE_NAV = {
  dotPulse: 'live-pulse',
} as const

/**
 * Urgent live call on the home
 * @type {Record<string, string>}
 */

export const LIVE_URGENT = {
  section: 'flex flex-col gap-3',
  label: PROPERTY_LABEL,
  list: 'flex flex-col gap-2',
  row: 'flex items-center gap-4 rounded-[var(--radius-lg)] border card-surface px-4 py-3 shadow-[var(--shadow-sm)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  rowLive: 'border-[var(--color-danger)]',
  rowAnnounced: 'border-[var(--color-border)]',
  dot: 'h-7 w-7 shrink-0',
  text: 'min-w-0 flex-1 truncate font-bold tracking-tight',
  go: 'shrink-0 text-sm font-bold text-[var(--color-danger)]',
} as const
