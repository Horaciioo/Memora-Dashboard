// Box of a column panel
const COLUMN_BOX = 'rounded-2xl border border-[var(--play-line)] bg-play-shade px-4 pt-6 pb-4'

/**
 * Friends column docked on the right
 * @type {Record<string, string>}
 */

export const PLAY_FRIENDS = {
  // Same box as the friends list, as tall as its content
  live: `flex max-h-72 flex-col gap-2 ${COLUMN_BOX}`,
  liveBody: 'flex min-h-0 flex-col gap-0.5 overflow-y-auto overscroll-contain',
  // Blurred fade at the bottom edge, more below
  fade: '[mask-image:linear-gradient(to_bottom,black_calc(100%-3rem),transparent)]',
  recent:
    'group relative flex shrink-0 items-center rounded-xl transition-colors hover:bg-play-nest',
  recentLink:
    'flex min-w-0 flex-1 items-center gap-2.5 rounded-xl px-2.5 py-1 focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  recentLogo: 'size-7 shrink-0',
  recentName: 'min-w-0 flex-1 truncate text-sm font-bold text-[var(--play-ink)]',
  recentGlyph: 'size-4 shrink-0 text-[var(--play-ink-faint)]',
  recentForget:
    'mr-2 inline-flex size-7 shrink-0 items-center justify-center rounded-lg opacity-0 transition-opacity hover:bg-play-press focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-[var(--play-key)] group-hover:opacity-100',
  column: 'relative z-20 flex w-[var(--col-w)] shrink-0 flex-col gap-3 max-lg:hidden',
  root: `flex min-h-0 flex-1 flex-col gap-4 ${COLUMN_BOX}`,
  // Same box inside the phone sheet, the sheet scrolls
  sheet: 'flex flex-col gap-4',
  sheetBody: 'flex flex-col gap-5',
  title: 'px-1 text-lg font-bold tracking-tight text-[var(--play-ink)]',
  head: 'flex items-center justify-between gap-2 px-1',
  headKeys: 'flex items-center gap-2',
  headKey:
    'inline-flex size-8 items-center justify-center rounded-lg bg-play-nest text-[var(--play-ink)] transition-colors hover:bg-play-press focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  headKeyOn: 'bg-play-press',
  headGlyph: 'size-4',
  tabs: 'flex w-full items-stretch',
  tab: 'flex-1 rounded-lg py-1.5 text-center text-lg font-bold tracking-tight text-[var(--play-ink-faint)] transition-colors hover:text-[var(--play-ink)] focus-visible:outline-2 focus-visible:outline-[var(--play-key)] not-first:border-l not-first:border-[var(--play-line)]',
  tabOn: 'text-[var(--play-key)] hover:text-[var(--play-key)]',
  field:
    'h-10 w-full rounded-xl bg-play-nest px-3 text-sm text-[var(--play-ink)] placeholder:text-[var(--play-ink-faint)] focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  scroll: 'flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain',
  section: 'flex flex-col gap-1',
  sectionTitle:
    'px-3 pb-1 text-micro font-bold tracking-wide text-[var(--play-ink-faint)] uppercase',
  row: 'group relative flex min-h-14 items-center gap-3 rounded-xl px-3 py-1.5 transition-colors hover:bg-play-nest',
  rowOff: 'opacity-65',
  rowWho:
    'flex min-w-0 flex-1 items-center gap-3 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  rowText: 'flex min-w-0 flex-1 flex-col',
  rowName: 'truncate text-sm font-bold text-[var(--play-ink)]',
  rowNote: 'truncate text-xs text-[var(--play-ink-faint)]',
  rowLive: 'truncate text-xs font-semibold text-[var(--play-gold-ink)]',
  rowActions: 'flex shrink-0 items-center gap-1.5',
  small:
    'inline-flex h-8 items-center rounded-lg px-3 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--play-key)] disabled:opacity-50',
  smallGhost: 'bg-play-lift text-[var(--play-ink)] hover:bg-play-press',
  smallMain: 'bg-[var(--play-key)] text-[var(--play-key-ink)] hover:brightness-110',
  // Request: raised card, keys side by side under the name
  requestsRow:
    'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-play-nest focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  requestsFaces: 'flex shrink-0 items-center',
  requestsFace: 'not-first:-ml-3',
  requestsText: 'flex min-w-0 flex-1 flex-col',
  requestsBadge:
    'inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[var(--play-key)] px-1.5 text-xs font-bold text-[var(--play-key-ink)]',
  requestsCaret: 'size-4 shrink-0 text-[var(--play-ink-faint)] transition-transform',
  requestsCaretOpen: 'rotate-90',
  requestsDivider: 'border-b border-[var(--play-line)] pb-3',
  request: 'flex flex-col gap-3 rounded-2xl bg-play-nest p-3',
  requestNew: 'bg-[color-mix(in_srgb,var(--play-key)_12%,transparent)]',
  requestKeys: 'grid grid-cols-2 gap-2',
  requestKeysOne: 'grid grid-cols-1 gap-2',
  requestKey:
    'inline-flex h-9 items-center justify-center rounded-xl bg-play-lift px-3 text-sm font-bold text-[var(--play-ink)] transition-colors hover:bg-play-press focus-visible:outline-2 focus-visible:outline-[var(--play-key)] disabled:opacity-50',
  requestKeyMain:
    'inline-flex h-9 items-center justify-center rounded-xl bg-[var(--play-key)] px-3 text-sm font-bold text-[var(--play-key-ink)] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[var(--play-key)] disabled:opacity-50',
  empty: 'px-3 py-4 text-center text-sm text-[var(--play-ink-faint)]',
  results: 'flex flex-col gap-1',
} as const
