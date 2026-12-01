/**
 * Stats sections and history rows
 * @type {Record<string, string>}
 */

export const PLAY_HISTORY = {
  list: 'flex flex-col gap-2',
  empty: 'play-glass rounded-2xl p-5 text-sm text-[var(--play-ink-soft)] italic',
  chips: 'flex gap-2 overflow-x-auto pb-1',
  chip: 'play-glass flex min-h-10 shrink-0 items-center rounded-full px-4 text-sm font-bold text-[var(--play-ink-soft)]',
  chipOn: 'bg-[var(--play-panel-strong)] text-[var(--play-ink)] shadow',
  card: 'play-glass group rounded-2xl',
  row: 'flex min-h-16 cursor-pointer list-none items-center gap-3 px-3 py-2 marker:hidden active:scale-[0.99] [&::-webkit-details-marker]:hidden',
  faces: 'mt-1 flex items-center -space-x-1.5',
  more: 'pl-2.5 text-xs font-bold text-[var(--play-ink-soft)]',
  fact: 'text-xs font-bold text-[var(--play-ink-soft)]',
  chevron: 'size-4 shrink-0 text-[var(--play-ink-soft)] transition-transform group-open:rotate-180',
  detail: 'flex flex-col gap-3 border-t border-[var(--play-ink-soft)]/15 px-3 py-3',
  standing: 'flex flex-col gap-1.5',
  seat: 'flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm text-[var(--play-ink)]',
  seatMe: 'bg-[var(--play-panel-strong)] font-bold',
  place: 'w-5 text-center text-xs font-bold tabular-nums text-[var(--play-ink-soft)]',
  seatName: 'flex min-w-0 flex-1 items-center gap-2 truncate',
  botTag:
    'rounded-full bg-[var(--play-panel-strong)] px-2 py-0.5 text-micro font-bold text-[var(--play-ink-soft)] uppercase',
  seatScore: 'text-xs font-bold tabular-nums text-[var(--play-ink-soft)]',
  replay:
    'self-start text-sm font-bold text-[var(--play-gold-ink)] underline-offset-2 hover:underline',
  page: 'play-glass flex min-h-11 items-center justify-center rounded-full text-sm font-bold text-[var(--play-ink)]',
  logo: 'size-10',
  body: 'flex min-w-0 flex-1 flex-col',
  game: 'truncate text-sm font-bold text-[var(--play-ink)]',
  meta: 'text-xs text-[var(--play-ink-soft)]',
  side: 'flex flex-col items-end gap-0.5',
  WIN: 'text-sm font-bold text-[var(--color-success)]',
  DRAW: 'text-sm font-bold text-[var(--play-ink-soft)]',
  LOSS: 'text-sm font-bold text-[var(--color-danger)]',
  xp: 'text-xs font-bold tabular-nums text-[var(--play-gold-ink)]',
} as const
