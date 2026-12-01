import { FLOATING } from '@/declarations/ui/variants/pages/shared'

/**
 * Page screen
 * @type {Record<string, string>}
 */

export const PAGE_VIEW_STYLES = {
  column: 'mx-auto flex w-full max-w-3xl flex-col gap-6',
  columnWide: 'max-w-none',
  topBar: 'flex items-center gap-1',
  shareHost: 'relative',
  shareButton:
    'inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] px-2 text-sm font-medium transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  shareButtonOpen: 'bg-[var(--color-hover)]',
  barIcon:
    'inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  barGlyph: 'size-4',
  sync: 'mr-1 inline-flex items-center gap-1.5 text-sm text-[var(--color-ink-subtle)]',
  syncAlert: 'text-[var(--color-caution)]',
  syncGlyph: 'size-4 shrink-0',
  syncLabel: 'hidden whitespace-nowrap lg:inline',
  syncRetry: 'font-semibold underline underline-offset-2',
  banner:
    'flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] card-surface p-4 sm:flex-row sm:items-center sm:justify-between',
  bannerText: 'flex flex-col gap-1 text-sm',
  bannerTitle: 'font-semibold text-[var(--color-ink)]',
  bannerMeta: 'text-xs text-[var(--color-ink-subtle)]',
  bannerActions: 'flex shrink-0 flex-wrap gap-2',
  heading: 'flex flex-col gap-2',
  trail: 'text-sm',
  trailList: 'flex flex-wrap items-center gap-1 text-[var(--color-ink-subtle)]',
  trailItem: "flex items-center gap-1 after:content-['/'] after:opacity-50 last:after:content-none",
  trailLink:
    'inline-flex items-center gap-1 rounded-[var(--radius-xs)] px-1 hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  readOnly: 'text-sm text-[var(--color-ink-subtle)] italic',
  // Rail floating on the right edge, one icon until opened
  commentsHost: 'fixed top-1/2 right-3 z-40 flex -translate-y-1/2 flex-col items-end gap-2',
  commentsToggle: `${FLOATING} flex size-11 cursor-pointer items-center justify-center text-[var(--color-ink)] transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]`,
  commentsToggleOpen: 'bg-[var(--color-hover)]',
  commentsGlyph: 'size-5',
  commentsRail: `${FLOATING} popover-enter fixed top-24 right-3 bottom-4 z-40 flex w-[min(20rem,calc(100vw-1.5rem))] flex-col gap-3 p-3`,
  commentsTitle: 'px-1 text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  commentsEmpty: 'px-1 text-sm text-[var(--color-ink-subtle)] italic',
  commentList: 'flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto',
  comment: 'flex items-start gap-2.5',
  commentResolved: 'opacity-60',
  commentBody: 'flex min-w-0 flex-1 flex-col gap-0.5',
  commentAuthor: 'truncate text-sm font-semibold text-[var(--color-ink)]',
  commentDate: 'text-xs text-[var(--color-ink-subtle)] italic',
  commentText: 'text-sm whitespace-pre-wrap text-[var(--color-ink)]',
  commentActions: 'flex shrink-0 items-center gap-0.5',
  commentAction:
    'inline-flex size-6 cursor-pointer items-center justify-center rounded-[var(--radius-xs)] text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  commentActionGlyph: 'size-3.5',
  // One thread, replies stepped in
  thread: 'flex flex-col gap-2',
  replies: 'ml-8 flex flex-col gap-2 border-l border-[var(--color-border)] pl-3',
  replyLink:
    'ml-8 self-start cursor-pointer text-xs font-semibold text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  // Version history drawer
  history: 'flex flex-col gap-4',
  historyList: 'flex flex-col gap-1',
  historyItem:
    'flex cursor-pointer flex-col items-start rounded-[var(--radius-md)] px-3 py-2 text-left text-sm transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  historyItemActive: 'bg-[var(--color-hover)]',
  historyMeta: 'text-xs text-[var(--color-ink-subtle)]',
  historyPreview:
    'rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4',
  historyNote: 'text-sm text-[var(--color-ink-subtle)] italic',
  composerOpen:
    'cursor-pointer rounded-[var(--radius-md)] border border-dashed border-[var(--color-border-strong)] px-3 py-2 text-left text-sm text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
} as const

/**
 * Private section of the rail
 * @type {Record<string, string>}
 */

export const PAGE_RAIL_STYLES = {
  head: 'group/pages flex items-center gap-1 pr-1',
  headLink: 'w-auto flex-1',
  create: 'w-full cursor-pointer text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]',
  divider: 'mx-3 my-1 h-px border-0 bg-[var(--color-border)]',
  subhead:
    'px-3 pt-3 pb-1 text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  row: 'group/page flex items-center gap-0.5 rounded-[var(--radius-lg)] px-3 transition-colors hover:bg-[var(--color-surface)]',
  rowActive: 'bg-[var(--color-surface)] font-semibold',
  toggle:
    'flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  link: 'flex min-h-8 min-w-0 flex-1 items-center gap-2 py-1 text-caption font-medium text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  emoji: 'w-5 shrink-0 text-center leading-none',
  glyph: 'size-4 shrink-0',
  title: 'truncate',
  add: 'flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-subtle)] opacity-100 hover:text-[var(--color-ink)] focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] md:opacity-0 md:group-hover/page:opacity-100',
  dragged: 'opacity-40',
  category: 'rounded-[var(--radius-lg)] transition-colors',
  // Same title-to-pages air as the destinations groups
  categoryGroup: 'flex flex-col gap-2',
  categories: 'flex flex-col gap-4',
  categoryOver: 'bg-[var(--color-surface)] ring-1 ring-[var(--color-border)]',
  categoryHead: 'group/page flex cursor-grab items-center gap-1 pr-1 pl-3',
  categoryName:
    'min-w-0 flex-1 truncate pb-1 text-xs font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  categoryEmpty: 'pl-3',
  dropHint:
    'mx-3 my-1 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] px-2 py-2 text-center text-xs text-[var(--color-ink-subtle)]',
  empty: 'py-1 text-xs text-[var(--color-ink-subtle)] italic',
} as const

/**
 * Offline reading
 * @type {Record<string, string>}
 */

export const PAGE_OFFLINE_STYLES = {
  column: 'mx-auto mt-6 flex w-full max-w-2xl flex-col gap-4 px-4 text-left',
  title: 'text-section font-bold text-[var(--color-ink)]',
  lead: 'text-sm text-[var(--color-ink-subtle)]',
  back: 'self-start text-sm font-semibold underline underline-offset-4',
  draft: 'text-xs font-semibold text-[var(--color-caution)]',
} as const
