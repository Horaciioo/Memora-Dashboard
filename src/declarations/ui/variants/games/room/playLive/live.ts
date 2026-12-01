// Glass of the Play boxes
const GLASS = 'play-glass rounded-3xl'

/**
 * Tables being played, in the hubs
 * @type {Record<string, string>}
 */

export const PLAY_LIVE = {
  box: `${GLASS} flex min-h-0 flex-col gap-4 p-5`,
  // Content already inside a scroll box
  flat: 'flex min-h-0 flex-col gap-4',
  head: 'flex items-center gap-2 px-1',
  title: 'text-sm font-extrabold tracking-wide text-[var(--play-ink)] uppercase',
  list: 'flex min-h-0 flex-col gap-2 overflow-y-auto',
  card: 'flex flex-col gap-3.5 rounded-2xl bg-[var(--play-chip)] p-4 ring-1 ring-[var(--play-line)]',
  cardMine: 'ring-2 ring-[var(--play-key)]',
  top: 'flex items-center gap-3',
  logo: 'size-11 shrink-0',
  text: 'flex min-w-0 flex-1 flex-col',
  name: 'truncate text-sm font-extrabold text-[var(--play-ink)]',
  stage: 'text-xs font-bold text-[var(--play-ink-soft)]',
  stageLive: 'text-[var(--play-live)]',
  bottom: 'flex flex-col gap-3',
  faces: 'flex items-center -space-x-2',
  face: 'ring-2 ring-[var(--play-panel-strong)]',
  more: 'grid size-7 place-items-center rounded-full bg-[var(--play-chip)] text-[0.65rem] font-extrabold text-[var(--play-ink)] ring-2 ring-[var(--play-panel-strong)]',
  count: 'ml-3 whitespace-nowrap text-xs font-semibold tabular-nums text-[var(--play-ink-soft)]',
  actions: 'flex w-full items-center gap-2',
  action: 'h-11 w-full min-w-0 flex-1',
} as const
