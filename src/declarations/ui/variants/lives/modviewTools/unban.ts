import { NEST_QUOTE_COMPACT } from '@/declarations/ui/nest'

/**
 * Unban requests desk
 * @type {Record<string, string>}
 */

export const MODVIEW_UNBAN = {
  // Popover from the sidebar
  iconButton:
    'flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] hover:bg-[var(--color-hover)]',
  icon: 'size-4',
  // List
  list: 'flex min-h-0 flex-1 flex-col',
  listHead: 'flex items-center justify-between gap-2 px-2 pb-2',
  listCount: 'text-sm font-semibold',
  sort: 'flex shrink-0 items-center rounded-[var(--radius-md)] border border-[var(--color-border)] p-0.5',
  sortButton:
    'rounded-[var(--radius-sm)] px-2 py-1 text-xs font-bold text-[var(--color-ink-subtle)] aria-pressed:bg-[var(--color-hover)] aria-pressed:text-[var(--color-ink)]',
  rows: 'relative flex min-h-0 flex-1 flex-col overflow-y-auto',
  rowsLarge: 'gap-1 p-1',
  row: 'flex w-full items-center gap-2.5 px-2 py-2.5 text-left transition-colors hover:bg-[var(--color-hover)]',
  rowOn: 'bg-[var(--color-hover)]',
  // Desk rows: roomy, the pill glides under the open one
  rowLarge:
    'relative z-10 gap-3.5 rounded-[var(--radius-lg)] px-4 py-3.5 hover:bg-[var(--color-hover)]',
  rowLargeOn: 'bg-transparent hover:bg-transparent',
  nameLarge: 'text-base',
  metaLarge: 'text-sm',
  pill: 'tab-indicator glass-pill pointer-events-none absolute top-0 left-0 rounded-[var(--radius-lg)]',
  rowBody: 'flex min-w-0 flex-1 flex-col',
  rowName: 'truncate text-sm font-bold',
  rowMeta: 'truncate text-xs text-[var(--color-ink-subtle)]',
  empty: 'px-3 py-6 text-center text-sm text-[var(--color-ink-subtle)] italic',
  pager:
    'flex items-center justify-between gap-2 border-t border-[var(--color-border)] px-2 py-1.5',
  pagerLabel: 'text-xs font-bold tabular-nums text-[var(--color-ink-subtle)]',
  pagerButtons: 'flex items-center gap-1',
  // Expanded desk, over the stage
  desk: 'course-pop absolute inset-0 z-40 flex min-h-0 flex-col overflow-hidden rounded-[var(--radius-sm)] bg-[var(--twitch-background)]',
  deskHead: 'flex items-center gap-2 bg-[var(--twitch-head)] px-3 py-2',
  deskTitle:
    'min-w-0 flex-1 truncate text-sm font-bold tracking-tight text-[var(--color-ink-accent)]',
  deskBody: 'flex min-h-0 flex-1',
  deskList:
    'glass-thick m-3 flex min-h-0 w-[26rem] shrink-0 flex-col rounded-[var(--radius-xl)] border p-3',
  detail: 'flex min-h-0 min-w-0 flex-1 flex-col',
  detailScroll: 'page-swap flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4',
  who: 'flex items-center gap-3',
  whoName: 'text-lg font-bold',
  whoNote: 'text-xs text-[var(--color-ink-subtle)]',
  figures: 'grid grid-cols-2 gap-4 sm:grid-cols-4',
  figureLabel: 'text-xs text-[var(--color-ink-subtle)]',
  figureValue: 'text-sm font-bold',
  tabs: 'flex items-center gap-4 border-b border-[var(--color-border)]',
  tab: 'border-b-2 border-transparent pb-1.5 text-sm font-semibold text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]',
  tabOn: 'border-[var(--color-brand-600)] text-[var(--color-ink)]',
  log: 'flex flex-col gap-1.5 text-sm',
  logLine: 'break-words',
  logTime: 'mr-2 font-[family-name:var(--font-mono)] text-micro text-[var(--color-ink-subtle)]',
  comment: 'flex flex-col gap-0.5 text-sm',
  commentHead: 'text-xs text-[var(--color-ink-subtle)]',
  footer: 'flex flex-col gap-3 border-t border-[var(--color-border)] p-3',
  request: `${NEST_QUOTE_COMPACT} text-sm break-words`,
  actions: 'flex flex-wrap gap-2',
} as const
