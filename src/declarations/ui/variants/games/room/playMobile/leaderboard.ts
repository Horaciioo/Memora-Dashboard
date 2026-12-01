/**
 * Ranking podium: the first three rise in turn, the rest slide in below
 * @type {Record<string, string>}
 */

export const PLAY_LEADER_PODIUM = {
  stage: 'flex flex-col gap-6',
  // Free stage under a gold spotlight, no card around it
  scene:
    'relative isolate overflow-hidden rounded-3xl px-2 pt-6 sm:px-8 before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(ellipse_at_50%_100%,color-mix(in_srgb,var(--play-gold)_30%,transparent),transparent_70%)]',
  filters: 'flex flex-col items-stretch gap-3 sm:flex-row sm:items-stretch sm:justify-center',
  game: 'w-full sm:w-60',
  // Same height and fill as the measure switch
  gameField: 'h-full min-h-12 bg-play-nest px-4',
  row: 'flex items-end justify-center gap-2 sm:gap-4',
  place: 'play-podium-place flex min-w-0 max-w-48 flex-1 basis-0 flex-col items-center gap-1',
  // Bottom room for the level bubble hanging under the portrait
  face: 'relative flex flex-col items-center pt-8 pb-7',
  faceWinner: 'pb-10',
  crown: 'absolute top-0 size-8 text-[var(--play-gold-ink)]',
  name: 'w-full truncate text-center text-sm font-extrabold sm:text-base',
  value: 'text-xs font-semibold tabular-nums text-[var(--play-ink-soft)]',
  block:
    'play-podium-block flex w-full items-start justify-center rounded-t-2xl pt-3 shadow-[inset_0_0.25rem_0_rgb(255_255_255/0.35)]',
  me: 'ring-2 ring-[var(--play-gold)]',
  // Rank four and below: lifted rows in one box
  rest: 'flex flex-col gap-2 rounded-3xl bg-play-nest p-3 ring-1 ring-[var(--play-line)]',
  restRow:
    'play-end-rise flex min-h-14 items-center gap-3 rounded-2xl bg-play-lift px-3 transition-colors hover:bg-play-chip',
  restRowMe: 'ring-2 ring-[var(--play-gold)]',
} as const

/**
 * Podium block height by place
 * @type {Record<number, string>}
 */

export const PLAY_LEADER_BLOCKS: Record<number, string> = {
  1: 'h-32 bg-[var(--play-medal-first)] sm:h-40',
  2: 'h-24 bg-[var(--play-medal-second)] sm:h-28',
  3: 'h-16 bg-[var(--play-medal-third)] sm:h-20',
}
