import { PANEL } from '@/declarations/ui/variants/games/play/shared'

export const PLAY_SHELL = {
  room: 'play-room fixed inset-0 z-40 flex flex-col overflow-hidden',
  floor: 'play-floor',
  // Page and friends side by side, each its own box on the ground
  body: 'relative z-10 flex min-h-0 w-full flex-1 md:gap-3 md:px-3 md:pb-3',
  // Hub page, the profile card floats at the bottom
  withAside: 'flex min-h-full flex-col',
  // Pages scroll here, the room itself never does; phone: top edge fades under the header
  content:
    'relative z-10 flex min-h-0 min-w-0 flex-1 flex-col gap-5 overflow-x-hidden overflow-y-auto overscroll-contain px-4 pt-5 pb-24 max-md:[mask-image:linear-gradient(to_bottom,transparent,black_1.5rem)] md:gap-8 md:pt-8 sm:px-8 md:rounded-2xl md:border md:border-[var(--play-line)] md:bg-play-shade md:pb-10 xl:px-12',
} as const

/**
 * Plain gradient backdrop of the room
 * @type {Readonly<Record<string, string>>}
 */

export const PLAY_SCENE_BANNER = {
  root: 'play-scene-banner pointer-events-none fixed inset-0 z-0 overflow-hidden',
  // Plain grey, lighter at the top
  art: 'absolute inset-0 bg-[linear-gradient(to_bottom,var(--play-haze),var(--play-night))]',
} as const

/**
 * Logos and banners of the games
 * @type {Record<string, string>}
 */

export const PLAY_BRAND = {
  logo: 'inline-flex shrink-0 items-center justify-center rounded-[28%] shadow-[0_0.3rem_0_var(--play-drop),inset_0_1px_0_var(--play-gloss)]',
  logoMark: 'size-[80%] [&_*]:animate-none!',
  // Tile-less logo, a light drop keeps it legible on any ground
  bare: 'inline-flex shrink-0 items-center justify-center',
  bareMark:
    'size-full overflow-visible drop-shadow-[0_0.15rem_0_var(--play-drop)] [&_*]:animate-none!',
  art: 'play-art absolute inset-0 size-full',
} as const

/**
 * Play pages
 * @type {Record<string, string>}
 */

export const PLAY_HUB = {
  callout: `${PANEL} flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm font-semibold text-[var(--play-ink)]`,
  // Painted ground under the road
  embers: 'pointer-events-none fixed inset-0 z-0 overflow-hidden',
  scenery: 'absolute inset-0 size-full',
  // Map canvas stretched over the room, hard pixels between tiles
  worldMap: 'absolute inset-0 size-full object-cover [image-rendering:pixelated]',
  // Soft veil keeping the menu readable over the map
  worldVeil:
    'absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(13_16_51/0.55),rgb(13_16_51/0.15)_70%)]',
  // Game cards
  games: 'grid gap-5 sm:grid-cols-2 2xl:grid-cols-4',
  skeleton:
    'min-h-64 animate-pulse rounded-3xl bg-[var(--play-panel-strong)] motion-reduce:animate-none',
  // Game hub, centred and fitted to the room: logo | divider | actions, never scrolling
  page: 'play-game-hub relative flex min-h-0 flex-1 flex-col',
  hub: 'relative flex min-h-0 flex-1 items-center justify-center max-sm:overflow-y-auto',
  hubSplit: 'flex flex-col items-center gap-8 lg:flex-row lg:gap-14 xl:gap-20',
  hubLive: 'w-full max-w-md shrink-0 lg:max-h-[min(36rem,calc(100dvh-14rem))] lg:w-[26rem]',
  hubIdentity: 'flex flex-col items-center gap-4 text-center',
  hubLogoLarge: 'size-44 sm:size-72',
  srOnly: 'sr-only',
  hubDivider: 'h-px w-48 shrink-0 rounded-full bg-[var(--play-ink-faint)] lg:h-80 lg:w-px',
  hubMenu: 'flex w-full max-w-sm flex-col gap-6',
  // Buttons of one family, the families spaced apart
  hubGroup: 'flex flex-col gap-3',
  hubButton: 'w-full py-3.5! text-base!',
  // Secondary views, one row under the actions
  hubRow: 'grid grid-cols-3 gap-2',
  hubButtonSmall: 'w-full px-2! py-2.5! text-sm!',
  // Tip wrapper stretched to its button
  tipBlock: 'flex! w-full',
  // Window opened over the hub, its own scroll
  sheet: 'fixed inset-0 z-30 grid place-items-center p-2 sm:p-6',
  sheetScrim: 'absolute inset-0 bg-[var(--play-night)]/45 backdrop-blur-sm',
  sheetWindow: `${PANEL} play-rise relative flex max-h-full w-full max-w-2xl flex-col gap-1.5 overflow-hidden p-1.5 shadow-[var(--shadow-sm)]`,
  sheetHead: 'flex shrink-0 items-center justify-between gap-3 px-3.5 pt-2.5 pb-1',
  sheetTitle: 'text-xs font-bold tracking-wide text-[var(--play-ink-soft)] uppercase',
  // Content held in one nested group
  sheetGroup: 'flex flex-col gap-4 rounded-[var(--radius-lg)] bg-play-nest p-4 sm:p-5',
  sheetClose:
    'grid size-9 place-items-center rounded-full text-[var(--play-ink-soft)] transition-colors hover:bg-play-lift hover:text-[var(--play-ink)]',
  sheetCloseIcon: 'size-4',
  sheetBody: 'flex min-h-0 flex-col gap-1.5 overflow-y-auto',
  backIcon: 'size-3.5',
  // Full-screen banner drawn behind a game hub
  groundArt: 'pointer-events-none fixed inset-0 z-0 size-full',
  // Finish laid over the banner
  groundFinish: 'pointer-events-none fixed inset-0 z-0 overflow-hidden',
  groundLight: 'play-finish-light absolute inset-0',
  groundVignette: 'play-finish-vignette absolute inset-0',
  groundGrain: 'play-finish-grain absolute inset-0',
  // Light paper banner, flips the room ink to dark
  groundArtSheet: 'play-ground-sheet pointer-events-none fixed inset-0 z-0 size-full',
  // Écho rings under the pointer
  echoRipples: 'pointer-events-none fixed inset-0 z-0 overflow-hidden',
  echoRipple: 'echo-ripple',
} as const
