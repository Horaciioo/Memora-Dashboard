/**
 * Top bar of the desktop launcher: account, history, page tabs, player
 * @type {Record<string, string>}
 */

export const PLAY_TOPBAR = {
  root: 'relative z-30 flex h-14 shrink-0 items-center gap-2 px-3 max-md:hidden',
  account:
    'flex h-10 items-center gap-1.5 rounded-xl px-2 text-[var(--play-ink)] transition-colors hover:bg-play-nest focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  brandMark: 'h-8 w-auto shrink-0',
  brandName: 'h-2.5 w-auto shrink-0',
  // Left end of the bar: logo and the app switch
  apps: 'relative shrink-0',
  appsMenu: '',
  chevron: 'size-4 text-[var(--play-ink-faint)]',
  go: 'relative grid size-9 shrink-0 place-items-center rounded-full text-[var(--play-ink-soft)] transition-colors hover:bg-play-nest hover:text-[var(--play-ink)] focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  goIcon: 'size-5',
  // Tabs sit in one strip, the pill glides behind the open one
  tabs: 'relative ml-2 flex min-w-0 items-center gap-1',
  pill: 'pointer-events-none absolute top-0 left-0 rounded-xl bg-play-lift',
  tab: 'relative z-10 flex h-10 shrink-0 items-center gap-2.5 rounded-xl px-3.5 text-sm font-bold text-[var(--play-ink-soft)] transition-colors hover:text-[var(--play-ink)] focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  tabOn: 'text-[var(--play-ink)]',
  icon: 'size-5 shrink-0',
  // Narrow screens keep the label of the open tab only
  label: 'max-xl:sr-only max-xl:group-aria-[current=page]/tab:not-sr-only',
  rule: 'mx-1.5 h-5 w-px shrink-0 bg-[var(--play-line)]',
  badge: 'absolute top-1.5 right-1.5 size-2.5 rounded-full bg-[var(--play-alert)]',
  menu: 'absolute top-full left-0 z-50 mt-2 flex w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-lg)]',
} as const

/**
 * Column resize handle
 * @type {Record<string, string>}
 */

export const PLAY_HANDLE = {
  base: 'absolute inset-y-0 z-30 w-2 cursor-col-resize touch-none after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:bg-[var(--play-key)] after:opacity-0 after:transition-opacity hover:after:opacity-60 focus-visible:after:opacity-100 data-[drag]:after:opacity-100 focus-visible:outline-none',
  right: '-right-1',
  left: '-left-1',
} as const
