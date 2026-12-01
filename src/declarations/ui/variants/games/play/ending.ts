/**
 * Confetti falling over the podium
 * @type {Record<string, string>}
 */

export const PLAY_CONFETTI_UI = {
  layer: 'pointer-events-none fixed inset-0 z-30 overflow-hidden',
  piece: 'play-confetti absolute top-0 block',
} as const

/**
 * End of a game: replay, new game and hub under the result
 * @type {Record<string, string>}
 */

export const PLAY_END = {
  bar: 'play-end-rise flex flex-wrap items-center justify-center gap-2 px-4 pb-4',
  count: 'w-full text-center text-sm font-semibold text-[var(--play-ink-soft,inherit)] opacity-80',
  action: 'gap-2 px-4! py-2.5! text-sm!',
} as const
