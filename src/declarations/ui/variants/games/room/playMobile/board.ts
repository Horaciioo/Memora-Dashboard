/**
 * Leaderboard: key tabs, medal boxes
 * @type {Record<string, string>}
 */

export const PLAY_BOARD = {
  root: 'flex flex-col gap-4',
  rows: 'flex flex-col gap-2',
  row: 'flex min-h-14 items-center gap-3 rounded-2xl bg-play-nest px-3 ring-1 ring-[var(--play-line)] transition-colors hover:bg-play-lift',
  rowMe: 'bg-play-lift ring-2 ring-[var(--play-gold)]',
  rank: 'w-7 text-center text-lg font-bold tabular-nums',
  name: 'min-w-0 flex-1 truncate text-sm font-bold',
  value: 'shrink-0 text-xs font-bold tabular-nums opacity-80',
} as const

/**
 * Foldable stats section on a phone
 * @type {Record<string, string>}
 */

export const PLAY_FOLD = {
  head: 'flex min-h-11 w-full items-center justify-between gap-3 text-left',
  chevron: 'size-5 shrink-0 -rotate-90 text-[var(--play-ink-soft)] transition-transform',
  chevronOpen: 'rotate-0',
  body: 'play-rise flex flex-col gap-3',
} as const
