// Open and close share one slow spring
const EASE = 'duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'

/**
 * Play tab bar on a phone, Clash Royale style
 * @type {Record<string, string>}
 */

export const PLAY_TABS = {
  bar: `fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 items-end border-t border-[color-mix(in_srgb,var(--play-key)_60%,transparent)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--play-key)_32%,transparent),color-mix(in_srgb,var(--play-key-deep)_38%,transparent))] backdrop-blur-md px-1 pt-1.5 pb-[max(0.5rem,calc(env(safe-area-inset-bottom)*0.8))] shadow-[inset_0_1px_0_var(--play-gloss),0_-0.25rem_1.25rem_color-mix(in_srgb,var(--play-key-deep)_35%,transparent)] md:hidden`,
  // Five equal cells, the open glyph rises with its word
  tab: `group relative flex min-h-[3.25rem] min-w-0 flex-col items-center justify-end gap-1 pb-0.5 rounded-2xl not-last:after:absolute not-last:after:top-1/2 not-last:after:right-0 not-last:after:h-7 not-last:after:w-px not-last:after:-translate-y-1/2 not-last:after:bg-[color-mix(in_srgb,var(--play-key)_45%,transparent)] active:scale-95`,
  // Games tab, its glyph standing over the bar
  tabHome: 'z-10',
  lift: `relative z-10 transition-transform ${EASE} group-aria-[current=page]:-translate-y-1`,
  liftHome: '-mt-8',
  icon: `size-9 transition-[scale,filter] ${EASE} group-active:scale-90`,
  iconHome: `size-[3.75rem] drop-shadow-[0_0.3rem_0.4rem_color-mix(in_srgb,var(--play-key-deep)_55%,transparent)] transition-[scale,filter] ${EASE} group-active:scale-90`,
  // Open: full colour. Rest: smaller, muted
  iconOn: 'scale-110',
  iconRest: 'scale-90 saturate-[0.6]',
  badge:
    'absolute -top-0.5 -right-0.5 size-3 rounded-full bg-[var(--play-alert)] ring-2 ring-[var(--color-surface-raised)]',
  label: `relative z-10 max-h-4 max-w-full truncate text-micro leading-none font-bold tracking-tight text-[var(--color-ink)] uppercase transition-[max-height,opacity,translate] ${EASE}`,
  labelRest: `relative z-10 max-h-0 tracking-wide text-[var(--color-ink)] uppercase translate-y-1 overflow-hidden text-micro leading-none font-bold opacity-0 transition-[max-height,opacity,translate] ${EASE}`,
  menu: 'absolute bottom-full left-1/2 z-50 mb-3 flex w-60 -translate-x-1/2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-lg)]',
  menuItem:
    'flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-sm font-bold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-hover)]',
  menuLeave: 'text-[var(--color-danger)]',
  // Category title above a group
  menuHeading:
    'px-3 pt-1.5 pb-0.5 text-xs font-bold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  menuText: 'min-w-0 flex-1 truncate',
  menuCaret: 'size-3.5 shrink-0 text-[var(--color-ink-subtle)]',
  menuIcon: 'size-6 shrink-0',
  // Page swap, slid from the tab side
  slide: 'flex min-h-full w-full flex-col gap-8',
  slideRight: 'max-md:play-slide-right',
  slideLeft: 'max-md:play-slide-left',
  slideUp: 'max-md:play-slide-up',
} as const

/**
 * Game hub strip: three chunky ticket segments, Jouer big in the middle
 * @type {Record<string, string>}
 */

export const PLAY_HUB_BAR = {
  bar: 'mt-auto flex flex-col gap-3 rounded-3xl border border-[var(--play-on-art)]/40 bg-[var(--play-panel-strong)] p-4 shadow-[0_0.5rem_1.5rem_var(--play-drop),inset_0_2px_0_var(--play-gloss)] md:hidden',
  divider: 'h-px w-full border-0 bg-play-shade shadow-[0_1px_0_var(--play-gloss)]',
  strip: 'flex items-stretch gap-2',
  segment:
    'play-key group flex min-h-16 min-w-0 flex-1 flex-col items-center justify-center gap-1 px-0 py-2',
  label: 'text-xs leading-none font-extrabold',
  icon: 'size-7 drop-shadow-[0_2px_0_var(--play-drop)] transition-transform duration-150 group-active:scale-90',
} as const

/**
 * Play home header on a phone
 * @type {Record<string, string>}
 */

export const PLAY_TOP = {
  // Stays put above the page, the safe area kept clear
  bar: 'relative z-30 flex shrink-0 items-center gap-2 px-4 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-1 md:hidden',
  // Same key as the red back key, in slate
  key: 'play-key play-key-ghost relative grid size-11 min-h-0 shrink-0 place-items-center rounded-2xl p-0 transition-transform active:scale-95',
  // Way back from a game hub, as wide as the own box
  back: 'play-key play-key-ghost flex h-11 min-h-0 min-w-0 flex-1 items-center gap-2 rounded-2xl px-3.5 py-0 text-sm font-extrabold transition-transform active:scale-[0.98]',
  backIcon: 'size-5 shrink-0',
  alert: 'absolute top-1.5 right-1.5 size-2.5 rounded-full bg-[var(--play-alert)]',
  keyIcon: 'size-6',
  sheet: 'flex flex-col gap-4',
  sheetTitle: 'text-lg font-bold',
} as const

/**
 * Game hub on a phone, three tabs
 * @type {Record<string, string>}
 */

export const PLAY_HUB_TABS = {
  root: 'relative z-10 flex min-h-0 flex-1 flex-col gap-4 pb-[calc(1rem+env(safe-area-inset-bottom))] md:hidden',
  sheet: 'flex flex-col gap-4',
  // Logo then the big button
  play: 'flex flex-1 flex-col items-center justify-center gap-6',
  logo: 'size-[min(14rem,32dvh)]',
  // Same look as the hub strip keys
  playButton: 'play-pop w-full min-h-12 py-2!',
  section: 'play-glass flex flex-col gap-3 rounded-3xl p-4',
  sectionTitle: 'text-xs font-bold tracking-wide text-[var(--play-ink-soft)] uppercase',
  // Desktop hub, hidden on a phone
  desktop: 'contents max-md:hidden',
} as const

/**
 * Game shell on a phone: gear, chat bar, bubbles
 * @type {Record<string, string>}
 */

export const PLAY_GAME_BAR = {
  // Room kept clear of the bar and the gear
  room: 'pb-[calc(3.75rem+env(safe-area-inset-bottom))]',
  roomKeys: 'pt-14',
  // Lobby page keeps its end clear of the bar
  spacer: 'h-20 shrink-0',
  gear: 'play-glass fixed top-[calc(0.75rem+env(safe-area-inset-top))] right-3 z-50 grid size-11 place-items-center rounded-2xl text-[var(--play-ink)] active:scale-90',
  gearIcon: 'size-5',
  // Docked on the bottom edge, its skin running under the home indicator
  bar: 'play-chat-dock fixed inset-x-0 bottom-0 z-50 flex items-center gap-1.5 p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]',
  key: 'grid size-11 shrink-0 place-items-center rounded-full bg-[var(--play-chip)] text-[var(--play-ink)] transition-transform active:scale-90',
  keyOff: 'opacity-50',
  keyIcon: 'size-6',
  input:
    'max-h-24 min-h-11 min-w-0 flex-1 resize-none rounded-full bg-[var(--play-chip)] px-4 py-2.5 text-base text-[var(--play-ink)] outline-none placeholder:text-[var(--play-ink-faint)] focus-visible:outline-2 focus-visible:outline-[var(--play-accent)]',
  bubbles:
    'pointer-events-none absolute inset-x-1 bottom-full mb-2.5 flex flex-col items-start gap-1.5',
  bubble: 'play-pop flex max-w-[85%] items-start gap-2 px-3 py-2 text-sm leading-snug',
  bubbleName: 'font-bold',
  sheet: 'flex flex-col gap-4',
  sheetTitle: 'text-lg font-bold',
  menuItem:
    'flex min-h-12 items-center gap-3 rounded-2xl bg-[var(--color-surface)] px-4 text-sm font-bold text-[var(--color-ink)] active:scale-[0.98]',
  menuDanger: 'text-[var(--color-danger)]',
  menuIcon: 'size-5',
} as const
