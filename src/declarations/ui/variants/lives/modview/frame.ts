/**
 * Mod View frame
 * @type {Record<string, string>}
 */

export const MODVIEW_FRAME = {
  root: 'flex min-h-0 w-full flex-col',
  // Hook read by the page shell to drop banner room and width cap
  bleed: 'modview-bleed flex-1 flex-row gap-[var(--modview-gap)]',
  embedded: 'h-[clamp(26rem,64dvh,44rem)] min-h-0 gap-3',
  bar: 'flex flex-wrap items-center gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-2 shadow-[var(--shadow-sm)]',
  channel: 'flex items-center gap-2 font-bold',
  platform: 'h-6 w-6 shrink-0',
  status:
    'flex min-w-0 flex-1 items-center gap-2 rounded-[var(--radius-lg)] bg-[var(--color-surface-sunken)] px-3 py-1.5 text-xs font-bold tracking-wide uppercase',
  livecon: 'flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase',
  liveconIcon: 'h-5 w-5',
  body: 'flex min-h-0 min-w-0 flex-1 gap-[var(--modview-gap)]',
  rail: 'hidden w-12 shrink-0 flex-col items-center gap-1.5 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] py-2 shadow-[var(--shadow-sm)] md:flex',
  railButton:
    'flex h-9 w-9 items-center justify-center rounded-[var(--radius-lg)] transition-colors hover:bg-[var(--color-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  railButtonOff: 'opacity-40 grayscale hover:opacity-100 hover:grayscale-0',
  railIcon: 'h-5 w-5',
  grid: 'grid grid-cols-1 min-h-0 flex-1 gap-3 overflow-y-auto lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,0.7fr)] lg:grid-rows-[minmax(0,1fr)] lg:overflow-hidden',
  column: 'flex min-h-0 flex-col gap-3',
  // Wrapper dropped in focus mode
  flat: 'contents',
  // Windows of a course focus
  focus: 'grid min-h-0 flex-1 auto-cols-fr gap-3 lg:grid-flow-col lg:grid-rows-[minmax(0,1fr)]',
  pair: 'grid grid-cols-1 min-h-0 flex-1 gap-3 sm:grid-cols-2',
} as const

/**
 * One window of the grid
 * @type {Record<string, string>}
 */

export const MODVIEW_WINDOW = {
  // Width ignores the content
  root: 'relative flex min-h-64 min-w-0 flex-col overflow-hidden contain-inline-size rounded-[var(--radius-sm)] bg-[var(--twitch-background)] transition-[box-shadow,transform] duration-[var(--motion-duration-panel)] lg:min-h-0',
  grow: 'flex-1',
  // Window of the workspace: the slot sizes it
  tiled: 'h-full min-h-0',
  headDraggable: 'cursor-grab active:cursor-grabbing',
  controls: 'flex shrink-0 items-center',
  control:
    'flex h-6 w-6 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  controlIcon: 'h-3.5 w-3.5',
  controlMore: 'h-[1.125rem] w-[1.125rem]',
  // Lit by a scene
  lit: 'z-20 scale-[1.01] shadow-[0_0_0_2px_var(--color-brand-600),0_0_0_8px_color-mix(in_oklab,var(--color-brand-600)_35%,transparent),var(--shadow-md)]',
  // Heading band tinted apart from the body, as on Twitch
  head: 'flex h-11 shrink-0 items-center gap-2 bg-[var(--twitch-head)] px-3',
  title: 'min-w-0 flex-1 truncate text-sm font-bold tracking-tight text-[var(--color-ink-accent)]',
  headAction:
    'rounded-[var(--radius-md)] px-2 py-1 text-xs font-bold text-[var(--color-brand-800)] transition-colors hover:bg-[var(--color-hover)]',
  body: 'min-h-0 flex-1 overflow-y-auto',
  flush: 'flex min-h-0 flex-1 flex-col',
  pad: 'p-3',
  empty: 'flex h-full flex-col items-center justify-center gap-2 p-6 text-center',
  emptyIcon: 'h-10 w-10',
  emptyTitle: 'text-sm font-bold',
  emptyBody: 'max-w-64 text-xs text-[var(--color-ink-subtle)]',
} as const

/**
 * Dim layer behind a lit window
 * @type {Record<string, string>}
 */

export const MODVIEW_SPOTLIGHT = {
  veil: 'pointer-events-none absolute inset-0 z-10 rounded-[var(--radius-xl)] bg-[var(--color-scrim)] backdrop-blur-[1.5px] transition-opacity duration-[var(--motion-duration-panel)]',
  stage: 'relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden',
} as const
