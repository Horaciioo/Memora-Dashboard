/**
 * Launcher home page
 * @type {Record<string, string>}
 */

export const PLAY_HOME = {
  root: 'mx-auto flex w-full max-w-[84rem] flex-col gap-10 max-md:hidden',
  tool: 'min-h-11 px-6 text-sm',
  sectionHead: 'flex flex-wrap items-end justify-between gap-3',
  section: 'flex flex-col gap-4',
  sectionTitle: 'text-lg font-bold tracking-tight text-[var(--play-ink)]',
  tiles: 'grid grid-cols-2 gap-5 @3xl:grid-cols-3 @6xl:grid-cols-4',
  stage: '@container flex min-w-0 flex-col gap-10',
  // Banner slider
  banners: 'flex flex-col gap-2',
  arrow:
    'grid size-8 place-items-center rounded-full text-[var(--play-ink-soft)] transition-colors hover:bg-play-lift hover:text-[var(--play-ink)] focus-visible:outline-2 focus-visible:outline-[var(--play-key)] disabled:pointer-events-none disabled:opacity-30',
  arrowIcon: 'size-4',
  dots: 'flex items-center justify-center gap-3 @5xl:hidden',
  dot: 'size-2 rounded-full bg-play-press transition-[width,background-color] hover:bg-[var(--play-ink-faint)]',
  dotOn: 'w-6 bg-[var(--play-key)] hover:bg-[var(--play-key)]',
  // Game tile, art edge to edge with its name over it
  card: 'group relative isolate aspect-video min-w-0 overflow-hidden rounded-2xl bg-play-shade ring-1 ring-[var(--play-line)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_1.2rem_2.4rem_var(--play-drop)] hover:ring-[var(--play-on-art)]/30',
  cardArt: '-z-10 transition-transform duration-500 group-hover:scale-110',
  cardShade:
    'absolute inset-0 -z-10 bg-linear-to-t from-[var(--color-media-shade)]/85 via-[var(--color-media-shade)]/25 via-50% to-transparent',
  cardPlay:
    'absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 scale-75 place-items-center rounded-full bg-[var(--game)] text-[var(--play-night)] opacity-0 shadow-[0_0.5rem_1.5rem_var(--play-drop)] transition-[opacity,transform] duration-200 group-hover:scale-100 group-hover:opacity-100',
  cardPlayIcon: 'size-6',
  cardText: 'absolute inset-x-0 bottom-0 flex min-w-0 flex-col px-4 pb-3.5',
  cardName: 'truncate text-xl leading-tight font-bold tracking-tight text-[var(--play-on-art)]',
  cardNote: 'truncate text-xs text-[var(--play-on-art)]/70',
  cardFaces: 'absolute right-3 bottom-3.5 flex items-center -space-x-2',
  cardLink:
    'absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--play-key)]',
} as const

/**
 * Own player box at the top of the friends column
 * @type {Record<string, string>}
 */

export const PLAY_ME_BOX = {
  host: 'relative rounded-2xl border border-[var(--play-line)] bg-play-shade p-3',
  // Phone header, the box stretches between the edge and the keys
  hostPhone: 'relative min-w-0 flex-1',
  root: 'flex w-full items-center gap-3 rounded-xl p-1 text-left focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  text: 'flex min-w-0 flex-1 flex-col gap-1',
  head: 'flex items-baseline justify-between gap-2',
  name: 'truncate text-sm leading-tight font-bold text-[var(--play-ink)]',
  level: 'shrink-0 text-xs leading-tight font-bold text-[var(--play-key)] tabular-nums',
  track: 'h-1.5 w-full overflow-hidden rounded-full bg-play-lift',
  fill: 'h-full rounded-full bg-[var(--play-key)] transition-[width] duration-500 motion-reduce:transition-none',
  xp: 'truncate text-micro leading-tight font-semibold text-[var(--play-ink-faint)] tabular-nums',
  menu: 'right-0 left-0 w-auto',
} as const

/**
 * Bell and settings keys at the right end of the top bar
 * @type {Record<string, string>}
 */

export const PLAY_ACTIVITY = {
  keys: 'ml-auto flex shrink-0 items-center gap-1',
  host: 'relative',
  badge: 'absolute top-0.5 right-0.5 size-2.5 rounded-full bg-[var(--play-alert)]',
  panel:
    'absolute top-full right-0 z-50 mt-2 flex max-h-[28rem] w-80 max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-lg)]',
  title:
    'shrink-0 border-b border-[var(--play-line)] px-4 py-3 text-sm font-bold text-[var(--play-ink)]',
  list: 'flex min-h-0 flex-col overflow-y-auto overscroll-contain p-2',
  // Inset rule above every row but the first
  row: 'relative flex items-start gap-3 rounded-xl px-2.5 py-3 not-first:before:absolute not-first:before:inset-x-2.5 not-first:before:-top-px not-first:before:h-px not-first:before:bg-[var(--play-line)]',
  rowNew: 'bg-play-nest',
  glyph: 'grid size-9 shrink-0 place-items-center rounded-xl bg-play-lift text-[var(--play-key)]',
  glyphIcon: 'size-4',
  text: 'flex min-w-0 flex-1 flex-col gap-0.5',
  line: 'text-sm leading-snug font-bold text-[var(--play-ink)]',
  note: 'text-micro leading-tight font-semibold text-[var(--play-ink-faint)] tabular-nums',
} as const
