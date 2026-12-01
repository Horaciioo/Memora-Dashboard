/**
 * Toast styles
 * @type {Record<string, string>}
 */

export const TOAST_STYLES = {
  // Top right, under the top bar on mobile
  stack:
    'toast-pile pointer-events-auto fixed inset-x-4 top-[calc(var(--shell-top-bar-h)_+_env(safe-area-inset-top)_+_0.75rem)] z-[60] md:inset-x-auto md:top-6 md:right-6 md:w-[min(26rem,calc(100vw-2rem))] print:hidden',
  stackSpread: 'toast-pile-spread',
  // Placed by .toast-pile
  item: 'absolute inset-x-0',
  // Space once spread
  gapPx: 8,
  toast:
    'toast-enter relative flex touch-pan-y items-start gap-3 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] py-3.5 pr-3 pl-3.5 text-sm shadow-[var(--shadow-lg)]',
  settle: 'transition-[transform,opacity] motion-reduce:transition-none',
  // Bare tone glyph, no badge behind it
  glyph: 'mt-px h-7 w-7 shrink-0',
  body: 'flex min-w-0 flex-1 flex-col gap-0.5 pt-1',
  title: 'font-medium leading-snug text-[var(--color-ink)]',
  // Result word of the line, red when it went wrong
  verb: 'font-bold',
  verbNegative: 'font-bold text-[var(--color-danger)]',
  description: 'text-sm leading-snug text-[var(--color-ink-subtle)]',
  dismiss:
    '-mt-0.5 -mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  closeGlyph: 'h-4 w-4',
  // Duration set inline
  countdown: 'toast-countdown absolute inset-x-0 bottom-0 h-1 origin-left',
  countdownPaused: '[animation-play-state:paused]',
  // Ongoing: hopping logo, travelling bar instead of the countdown
  ongoingGlyph: 'play-busy-logo mt-px size-7 shrink-0 object-contain',
  dots: 'inline-flex gap-px',
  dot: 'play-busy-dot',
  running: 'toast-running absolute bottom-0 left-0 h-1 w-1/3',
} as const

/**
 * Notification bell
 * @type {Record<string, string>}
 */

export const NOTIFICATION_STYLES = {
  // The unread count sits on the bell itself
  trigger: 'relative',
  // Small red dot on the bell corner
  pastille:
    'pointer-events-none absolute top-1 right-1 size-2.5 rounded-full bg-[var(--color-danger)] ring-2 ring-[var(--color-surface-raised)]',
  scrim: 'fixed inset-0 z-[65]',
  panel:
    'rail-reset surface-enter fixed z-[70] flex max-h-[min(28rem,70vh)] w-[min(21rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] glass-panel shadow-[var(--shadow-lg)]',
  header:
    'flex shrink-0 items-center justify-between gap-2 border-b border-[var(--color-border)] px-4 py-2.5',
  title: 'text-sm font-bold',
  body: 'flex-1 overflow-y-auto p-2',
  footer: 'flex shrink-0 flex-col gap-3 px-3 pb-3',
  // Rule stopping short of the box edges
  footerRule: 'mx-3 block h-px bg-[var(--color-border)]',
  footerLink:
    'flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-600)] px-5 py-3 text-base font-bold text-[var(--color-on-brand)] transition-colors hover:bg-[var(--color-brand-700)]',
  footerIcon: 'h-4 w-4',
  list: 'flex flex-col',
  // Inset rule between two rows
  divider: 'mx-4 block h-px bg-[var(--color-border)]',
  row: 'flex gap-3 rounded-[var(--radius-md)] px-2 py-2.5 transition-colors',
  rowUnread: 'bg-[var(--color-brand-soft)]/40',
  // Wraps the avatar exactly so the glyph sits on its bottom right corner
  portrait: 'relative flex shrink-0 self-start',
  glyph:
    'absolute -right-1 -bottom-1 flex h-4 w-4 items-center justify-center rounded-full ring-2 ring-[var(--color-surface-raised)]',
  glyphIcon: 'h-2.5 w-2.5',
  content: 'flex min-w-0 flex-1 flex-col gap-0.5',
  sentence: 'text-sm leading-snug text-[var(--color-ink)]',
  verb: 'font-bold',
  subject: 'truncate text-xs font-medium text-[var(--color-ink-subtle)]',
  foot: 'flex items-center gap-2 pt-1',
  moment: 'text-xs tabular-nums text-[var(--color-ink-subtle)]',
  // Whole row opens its target, one invisible link laid over it
  rowLinked: 'hover:bg-[var(--color-hover)]',
  rowLink:
    'absolute inset-0 z-10 rounded-[var(--radius-md)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  // Arrow showing on the row under the pointer, away from the remove control
  rowArrow:
    'pointer-events-none absolute right-3 bottom-2.5 h-4 w-4 text-[var(--color-ink-subtle)] opacity-0 transition-opacity group-hover/row:opacity-100',
  // Small way back to unread, above the row link
  markUnread:
    'relative z-20 cursor-pointer text-xs font-semibold text-[var(--color-ink-subtle)] underline underline-offset-2 transition-colors hover:text-[var(--color-ink)]',
  // Shows on the row under the pointer
  remove:
    'absolute top-2 right-2 z-20 flex h-6 w-6 items-center justify-center rounded-full text-[var(--color-ink-subtle)] opacity-0 transition-[opacity,background-color] group-hover/row:opacity-100 hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)] focus-visible:opacity-100',
  removeIcon: 'h-3.5 w-3.5',
  // Board toolbar and its older-entries button
  tools: 'flex flex-wrap items-center justify-between gap-3 pb-3',
  filters: 'flex items-center gap-1',
  more: 'flex justify-center pt-4',
} as const
