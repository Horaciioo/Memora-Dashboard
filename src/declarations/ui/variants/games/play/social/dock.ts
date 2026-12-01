import { BUBBLE, NOTE } from '@/declarations/ui/variants/games/play/shared'

/**
 * Dock at the bottom of Memora Play
 * @type {Record<string, string>}
 */

export const PLAY_DOCK = {
  wrap: 'fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 pointer-events-none max-md:hidden',
  bar: `${BUBBLE} pointer-events-auto relative flex items-center gap-2 rounded-full px-3 py-2 sm:gap-4 sm:px-5`,
  button:
    'group relative grid size-11 place-items-center rounded-full text-[var(--play-ink-soft)] transition-colors hover:bg-[var(--play-chip)] hover:text-[var(--play-ink)]',
  // Open key: the glyph grows, the box and its neighbours stay put
  buttonOn: 'bg-transparent! text-[var(--play-ink)] [&_svg]:scale-[1.4]',
  // Page title above a hovered key
  tip: 'play-glass pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-extrabold whitespace-nowrap text-[var(--play-ink)] opacity-0 transition-opacity group-hover:opacity-100 group-aria-expanded:hidden',
  // Game or invitation waiting, the glyph turns gold
  buttonCall: 'text-[var(--play-gold-ink)]',
  icon: 'size-5 transition-transform duration-200',
  avatarButton:
    'group relative mx-1 -my-6 rounded-full transition-transform hover:-translate-y-0.5',
  level:
    'absolute -right-1 -bottom-1 grid min-w-7 place-items-center rounded-full bg-[var(--play-gold)] px-1.5 py-0.5 text-xs font-extrabold tabular-nums text-[var(--play-night)] ring-2 ring-[var(--play-panel-strong)]',
  split: 'h-6 w-px bg-[var(--play-line)]',
  // Bubble pointing at its button
  bubble: `${BUBBLE} play-rise pointer-events-auto absolute bottom-full mb-20 flex w-80 max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col p-4 text-[var(--play-ink)]`,
  // Shrinking bubbles pointing at the key
  trail: 'play-glass play-pop pointer-events-none absolute rounded-full',
  head: 'play-rise-item flex items-center justify-between gap-3 pb-3',
  content: 'play-rise-item',
  title: 'text-sm font-extrabold tracking-wide uppercase',
  open: 'grid size-8 place-items-center rounded-full text-[var(--play-ink-soft)] hover:bg-[var(--play-chip)] hover:text-[var(--play-ink)]',
  openIcon: 'size-4',
  rows: 'flex max-h-96 flex-col divide-y divide-[var(--play-line)] overflow-y-auto rounded-[var(--radius-lg)] bg-play-nest px-4',
  row: 'flex flex-col gap-1.5 py-3',
  // Own game, a row of the sessions list
  resume: 'flex items-center gap-4 py-4',
  resumeActions: 'flex shrink-0 items-center gap-2',
  resumeLogo: 'size-16 shrink-0',
  resumeText: 'min-w-0 flex-1 text-base font-extrabold text-[var(--play-ink)]',
  rowHead: 'flex items-center justify-between gap-2 text-sm font-extrabold',
  rowName: 'flex min-w-0 items-center gap-2 truncate',
  rowLogo: 'size-7',
  rowValue: 'text-sm font-extrabold tabular-nums text-[var(--play-accent)]',
  rowNote: NOTE,
  rowActions: 'flex items-center gap-2 pt-1 pb-1.5',
} as const
