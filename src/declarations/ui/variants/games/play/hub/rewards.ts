import { PLAY_GOLD_TILE } from '@/declarations/ui/variants/games/play/shared'

/**
 * Memora Play room around the pages
 * @type {Record<string, string>}
 */

export const PLAY_REWARD = {
  layer: 'pointer-events-none fixed inset-0 z-60 grid place-items-center',
  xp: 'play-xp fixed bottom-40 left-1/2 text-[clamp(2.25rem,6dvh,3.5rem)] font-black tracking-tight text-[var(--play-ink)] tabular-nums [text-shadow:0_0.15rem_0_var(--play-drop)]',
} as const

/**
 * Trophy change window, banner on top and three figures
 * @type {Record<string, string>}
 */

export const PLAY_TROPHY_UI = {
  window: 'max-w-md gap-0 rounded-3xl p-0',
  banner: 'relative h-36 shrink-0 overflow-hidden',
  art: 'absolute inset-0 bg-[linear-gradient(to_bottom,var(--play-haze),var(--play-night))]',
  shade: 'absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,var(--play-glass-solid))]',
  medal: `${PLAY_GOLD_TILE} absolute bottom-0 left-1/2 grid size-20 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full`,
  medalIcon: 'size-10',
  body: 'flex flex-col items-center gap-5 px-6 pt-14 pb-6 text-center',
  title: 'text-2xl font-bold tracking-tight text-[var(--play-ink)]',
  text: 'max-w-xs text-sm text-[var(--play-ink-soft)]',
  figures: 'grid w-full grid-cols-3 gap-2',
  figure:
    'play-rise-item flex flex-col items-center gap-0.5 rounded-2xl bg-[var(--play-chip)] px-2 py-3',
  value: 'text-2xl font-bold tabular-nums text-[var(--play-ink)]',
  label: 'text-micro font-bold tracking-wide text-[var(--play-ink-soft)] uppercase',
  key: 'w-full justify-center',
} as const
