/**
 * Poster of the live on air: the creator's banner as the backdrop
 * @type {Record<string, string>}
 */

export const LIVE_STAGE = {
  root: 'relative isolate flex min-h-[26rem] flex-col justify-between gap-10 overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-media-shade)] p-5 text-[var(--color-on-media)] shadow-[var(--shadow-lg)] sm:p-8',
  backdrop: 'absolute inset-0 -z-20 h-full w-full scale-110 object-cover blur-2xl saturate-150',
  wash: 'absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_20%_30%,transparent,color-mix(in_srgb,var(--color-media-shade)_70%,transparent))]',
  halo: 'absolute -top-24 -left-24 -z-10 h-80 w-80 rounded-full bg-[var(--color-danger)] opacity-30 blur-3xl',
  hero: 'flex min-w-0 flex-col items-start gap-6 sm:flex-row sm:items-end',
  titleRow: 'flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-4',
  // Black pill on the poster, far from the creator
  cta: 'group inline-flex shrink-0 items-center gap-3 rounded-full bg-[var(--color-media-shade)] px-7 py-4 text-lg font-bold tracking-tight text-[var(--color-on-media)] ring-1 ring-[color-mix(in_srgb,var(--color-on-media)_25%,transparent)] shadow-[var(--shadow-lg)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[var(--shadow-xl,var(--shadow-lg))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-on-media)]',
  ctaArrow: 'h-5 w-5 transition-transform group-hover:translate-x-1',
  portrait: 'shrink-0 shadow-[var(--shadow-lg)] ring-4 ring-[var(--color-on-media)]',
  identity: 'flex min-w-0 flex-1 flex-col gap-3 self-stretch justify-end',
  creator: 'text-5xl leading-none font-bold tracking-tight sm:text-7xl',
  title: 'min-w-0 max-w-2xl text-lg opacity-90 sm:text-xl',
  // Every fact takes its share of the box, centred
  facts:
    'w-full justify-between border-t-0 pt-0 [&>div]:flex-1 [&>div]:items-center [&>div]:text-center [&_ul]:items-center',
  actions: 'w-full justify-center gap-3',
  dock: 'flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface p-4 text-[var(--color-ink)] sm:p-5',
} as const

/**
 * Tile of a live still to come
 * @type {Record<string, string>}
 */

export const LIVE_TILE = {
  root: 'relative flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface shadow-[var(--shadow-sm)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]',
  cover: 'relative h-36 shrink-0 overflow-hidden bg-[image:var(--gradient-soft)]',
  coverImage: 'h-full w-full scale-125 object-cover blur-xl saturate-150',
  body: 'flex flex-1 flex-col gap-4 p-4 sm:gap-5 sm:p-6',
  // Portrait and bubble side by side, straddling the cover edge
  head: 'relative z-10 -mt-28 mb-16 flex items-center gap-4',
  portrait:
    'relative shrink-0 translate-y-12 shadow-[var(--shadow-md)] ring-4 ring-[var(--color-surface)]',
  // The creator "says" the title: a speech bubble, two small ones trailing left to the portrait, the bubble riding over the banner
  speech: 'relative ml-6 translate-y-[4.5rem] sm:ml-8 flex min-w-0 flex-1 flex-col gap-0.5',
  bubble:
    'relative rounded-[var(--radius-xl)] bg-[var(--color-surface-raised)] px-4 py-3 sm:px-5 shadow-[var(--shadow-md)] ring-1 ring-[var(--color-border)]',
  bubbleDotNear:
    'absolute top-1/2 -left-4 size-3.5 -translate-y-1/2 rounded-full bg-[var(--color-surface-raised)] shadow-[var(--shadow-sm)] ring-1 ring-[var(--color-border)]',
  bubbleDotFar:
    'absolute top-[38%] -left-7 size-2.5 -translate-y-1/2 rounded-full bg-[var(--color-surface-raised)] shadow-[var(--shadow-sm)] ring-1 ring-[var(--color-border)]',
  identity: 'flex min-w-0 flex-1 flex-col gap-0.5 pb-1',
  creator:
    'flex items-center gap-2.5 text-xl leading-tight sm:text-2xl font-bold tracking-tight break-words',
  titleGlyph: 'size-6 shrink-0',
  // Indented past the platform glyph (size-6 + gap-2.5) to line up with the title
  title: 'pl-[2.125rem] text-sm text-[var(--color-ink-subtle)] italic',
  // Coordination sits in its own inset box
  panel:
    'rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-ink)_4%,transparent)] p-4',
  actions:
    'mt-auto grid grid-cols-2 gap-x-2 gap-y-5 *:w-full [&>*:first-child]:relative [&>*:first-child]:col-span-2 [&>*:last-child:nth-child(even)]:col-span-2 [&>*:first-child]:after:absolute [&>*:first-child]:after:inset-x-0 [&>*:first-child]:after:-bottom-2.5 [&>*:first-child]:after:h-px [&>*:first-child]:after:bg-[var(--color-border)] [&>*:not(:first-child)]:border [&>*:not(:first-child)]:border-[var(--color-border)]',
} as const

/**
 * Live closed within the day, a smaller box
 * @type {Record<string, string>}
 */

export const LIVE_RECENT = {
  list: 'grid grid-cols-1 gap-4 lg:grid-cols-2',
  root: 'flex flex-wrap items-center gap-4 rounded-[var(--radius-xl)] border border-[var(--color-border)] card-surface px-4 py-3 shadow-[var(--shadow-sm)]',
  identity: 'flex min-w-0 flex-1 flex-col',
  title: 'truncate font-bold tracking-tight',
  meta: 'text-xs text-[var(--color-ink-subtle)]',
  hint: 'text-xs text-[var(--color-caution)]',
  actions: 'flex shrink-0 flex-wrap items-center gap-2',
} as const
