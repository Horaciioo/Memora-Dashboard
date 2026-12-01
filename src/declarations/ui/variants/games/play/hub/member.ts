import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'
import { HEADING, NOTE } from '@/declarations/ui/variants/games/play/shared'

/**
 * Play blocks of a moderator file
 * @type {Record<string, string>}
 */

export const PLAY_MEMBER = {
  stack: 'flex flex-col gap-6',
  // Global card then one card per game
  cards: 'flex flex-col gap-3 p-4',
  grid: 'grid gap-3 sm:grid-cols-2',
  card: 'flex w-full flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_58%,transparent)] backdrop-blur-xl backdrop-saturate-150 p-4 text-left',
  hero: 'flex w-full flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface-sunken)_58%,transparent)] backdrop-blur-xl backdrop-saturate-150 p-5 text-left',
  off: 'opacity-60',
  clickable:
    'transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-brand)]',
  head: 'flex items-baseline justify-between gap-3',
  label: PROPERTY_LABEL,
  level: 'text-lg font-bold tabular-nums text-[var(--color-ink)]',
  heroLevel: 'text-3xl font-bold tabular-nums text-[var(--color-ink)]',
  xp: 'text-sm tabular-nums text-[var(--color-ink-subtle)]',
  // Level bar
  bar: 'flex flex-col gap-1',
  track: 'h-2 overflow-hidden rounded-full bg-[var(--color-track-off)]',
  fill: 'h-full rounded-full bg-[var(--color-brand)]',
  caption: 'text-xs tabular-nums text-[var(--color-ink-subtle)]',
  facts: 'flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--color-ink-subtle)]',
  // Wins, draws, losses
  record: 'flex items-center gap-2 text-sm tabular-nums',
  divider: 'h-4 w-px bg-[var(--color-border)]',
  win: 'font-bold text-[var(--color-success)]',
  draw: 'font-bold text-[var(--color-warning)]',
  loss: 'font-bold text-[var(--color-danger)]',
  unit: 'text-[var(--color-ink-subtle)]',
  empty: 'px-4 py-3 text-sm italic text-[var(--color-ink-subtle)]',
} as const

/**
 * Play progression board
 * @type {Record<string, string>}
 */

export const PLAY_STATS = {
  playerFrame: '@container',
  section: 'flex flex-col gap-3',
  heading: HEADING,
  bar: 'block h-4 w-full overflow-hidden rounded-full bg-[var(--play-track)]',
  barThin: 'block h-2 w-full overflow-hidden rounded-full bg-[var(--play-track)]',
  barFill: 'block h-full rounded-full bg-[var(--play-gold)]',
  games: 'grid gap-4 sm:grid-cols-2 xl:grid-cols-4',
  // Card topped by a band in its game colour
  game: 'play-raised flex flex-col overflow-hidden',
  gameBand:
    'flex h-24 items-center justify-center bg-[linear-gradient(135deg,var(--game),color-mix(in_srgb,var(--game)_60%,black))]',
  gameLogo: 'size-16 drop-shadow-[0_4px_0_var(--play-drop)]',
  gameText: 'flex min-w-0 flex-1 flex-col gap-2 p-4',
  gameHead: 'flex items-baseline justify-between gap-2',
  gameName: 'truncate text-lg font-bold',
  gameLevel: 'text-sm font-bold tabular-nums text-[var(--play-accent)]',
  glyph: 'size-6',
} as const

/**
 * Extra sections of a player sheet: top games, records, presence
 * @type {Record<string, string>}
 */

export const PLAY_PROFILE = {
  list: 'flex flex-col gap-2',
  row: 'flex items-center gap-3 rounded-[var(--radius-lg)] bg-play-nest p-3 transition-colors hover:bg-play-lift',
  logo: 'size-10 shrink-0',
  rowText: 'flex min-w-0 flex-1 flex-col',
  rowName: 'truncate text-sm font-bold',
  rowNote: NOTE,
  records: 'grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3',
  record: 'play-raised flex flex-col gap-1 p-4',
  recordValue: 'text-2xl font-bold tabular-nums tracking-tight',
  recordLabel: 'text-xs font-bold tracking-wide text-[var(--play-ink-faint)] uppercase',
  // Presence line and the gestures under the hero, one nested group
  presenceBox:
    'flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] bg-play-nest px-5 py-4',
  presence: 'text-sm font-bold text-[var(--play-ink-soft)]',
  presenceOn: 'text-[var(--play-gold-ink)]',
  actions: 'flex flex-wrap gap-2',
  key: 'play-key inline-flex items-center px-5 py-3 text-base font-bold',
  keyGhost: 'play-key play-key-ghost inline-flex items-center px-5 py-3 text-base font-bold',
  more: 'w-fit text-sm font-bold text-[var(--play-accent)] underline-offset-4 hover:underline',
} as const
