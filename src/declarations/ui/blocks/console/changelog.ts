import { NEST_QUOTE } from '@/declarations/ui/nest'

/**
 * Release notes classes
 * @type {Record<string, string>}
 */

export const CHANGELOG_BOARD = {
  page: 'max-w-4xl',
  // Version and day, read under the banner title
  meta: 'flex flex-wrap items-baseline gap-x-3',
  version: 'text-xs font-bold tracking-wide uppercase tabular-nums',
  date: 'text-xs font-semibold',
  // Build in use, closing the page
  running:
    'text-center font-[family-name:var(--font-mono)] text-micro tracking-wide text-[var(--color-ink-subtle)] uppercase',
  // Description box: lead, why, then one figure per category
  lead: 'text-lg font-semibold tracking-tight sm:text-xl',
  description: 'text-body leading-relaxed text-[var(--color-ink-subtle)]',
  descriptionBody: 'flex flex-col gap-4',
  rule: 'h-px w-full bg-[var(--color-border)]',
  figures: 'grid auto-cols-fr grid-flow-col divide-x divide-[var(--color-border)]',
  figure: 'flex min-w-0 flex-col items-center gap-1 px-2 text-center',
  figureValue: 'text-3xl leading-none font-bold tabular-nums',
  figureLabel: 'text-micro font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  blocks: 'flex flex-col gap-10',
  // Pages of a category inside its card, apart by a hairline
  groups: 'divide-y divide-[var(--color-border)]',
  group: 'flex flex-col gap-2.5 py-5 first:pt-0 last:pb-0',
  groupTitle: 'text-xs font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  comment: `${NEST_QUOTE} text-sm leading-relaxed text-[var(--color-ink-subtle)] italic`,
  commentLabel: 'sr-only',
  lines: 'flex flex-col gap-1.5',
  line: 'flex gap-3 text-body leading-relaxed',
  lineDot: 'mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full',
  archive: 'flex flex-wrap justify-center gap-2',
  archiveHead: 'flex flex-col items-center gap-4 text-center',
  archiveTitle: 'text-xl font-bold tracking-tight',
  monthList: 'flex flex-col gap-1',
  releaseRow: 'flex items-center gap-3 rounded-[var(--radius-md)] px-2 py-2',
  releaseRowLink:
    'flex items-center gap-3 rounded-[var(--radius-md)] px-2 py-2 transition-colors hover:bg-[var(--color-hover)]',
  releaseBody: 'flex min-w-0 flex-1 flex-col gap-0.5',
  releaseTitle: 'truncate text-sm font-semibold',
  releaseMeta: 'text-micro font-semibold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  releaseCurrent:
    'shrink-0 text-micro font-bold tracking-wide text-[var(--color-ink-accent)] uppercase',
  releaseChevron: 'h-4 w-4 shrink-0 text-[var(--color-ink-subtle)]',
  empty: 'flex flex-col items-center gap-1 py-16 text-center',
  emptyTitle: 'text-base font-semibold',
  emptyLead: 'text-sm text-[var(--color-ink-subtle)]',
} as const

/**
 * Release notice classes
 * @type {Record<string, string>}
 */

export const RELEASE_NOTICE = {
  wrap: 'relative',
  // Room above for the point, flush with the shortcut row
  wrapPointed: 'mx-4 pt-3 pb-1',
  // The ^ aimed at the shortcut box
  caret:
    'pointer-events-none absolute top-1.5 h-3 w-3 rotate-45 rounded-sm bg-[var(--color-gold-100)]',
  // Gradient plate
  frame:
    'group/news rail-reset relative z-10 overflow-hidden rounded-[var(--radius-lg)] bg-gradient-to-br from-[var(--color-gold-100)] via-[var(--color-gold-300)] to-[var(--color-gold-400)] text-black shadow-[var(--shadow-md)] ring-1 ring-white/40 ring-inset transition-shadow hover:shadow-[var(--shadow-lg)]',
  // Light veil from the top left
  veil: 'pointer-events-none absolute inset-0 bg-linear-to-br from-[var(--color-surface)]/50 via-[var(--color-surface)]/10 to-transparent',
  link: 'relative block p-3.5 pr-10',
  sheen:
    'pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-[var(--color-surface)]/55 to-transparent transition-[left] duration-[var(--motion-duration-celebrate)] ease-out group-hover/news:left-full motion-reduce:transition-none',
  kicker:
    'relative block font-[family-name:var(--font-mono)] text-micro font-bold tracking-wide text-black/70 uppercase',
  title: 'relative mt-1.5 line-clamp-2 block text-lg leading-tight font-bold tracking-tight',
  cta: 'relative mt-3 inline-flex items-center gap-1 rounded-full bg-black px-2.5 py-1 text-micro font-bold text-[var(--color-gold-100)]',
  ctaIcon: 'h-3 w-3',
  dismiss:
    'absolute top-2 right-2 z-20 flex h-7 w-7 items-center justify-center rounded-full text-black/55 transition-colors hover:bg-white/35 hover:text-black',
  dismissIcon: 'h-3.5 w-3.5',
} as const
