import type { VoteLook } from '@/declarations/ui/variants/games/golf'

/**
 * Launch vote of the games without a 3D course: soft tiles, round keys, tinted by the game key
 * @type {VoteLook}
 */

export const PLAY_VOTE: VoteLook = {
  // Opaque full screen, the lobby never shows through
  root: 'fixed inset-0 z-80 overflow-y-auto bg-[var(--play-night)] bg-[radial-gradient(60rem_40rem_at_50%_-10%,color-mix(in_srgb,var(--play-key)_45%,transparent),transparent_70%)] text-white select-none',
  stage:
    'relative z-10 flex min-h-dvh flex-col items-center justify-center gap-10 px-4 pt-4 pb-8 sm:gap-14',
  head: 'flex flex-col items-center gap-3',
  title: 'golf-vote-title text-center text-4xl font-black tracking-tight text-white sm:text-5xl',
  lead: 'golf-vote-title text-center text-base font-bold text-white/70 sm:text-lg',
  deck: 'relative flex w-full flex-col items-center py-2 [--vote-card:clamp(6rem,12vw,11rem)] [--vote-gap:clamp(1rem,3vw,3rem)]',
  band: 'hidden',
  row: 'relative flex flex-wrap items-start justify-center gap-x-[var(--vote-gap)] gap-y-6 px-4',
  card: 'golf-vote-card group/card relative flex w-[var(--vote-card)] flex-col items-center gap-3 outline-none',
  face: 'relative grid aspect-square w-full place-items-center overflow-hidden rounded-3xl bg-[color-mix(in_srgb,var(--play-key)_40%,var(--play-night))] shadow-[0_0.5rem_0_rgb(0_0_0/0.28)] transition-[filter,translate] duration-150 group-hover/card:-translate-y-1 group-hover/card:brightness-110 group-focus-visible/card:ring-4 group-focus-visible/card:ring-white group-data-[picked=true]/card:bg-[var(--play-key)]',
  faceOn: 'ring-4 ring-white',
  faceFramed: 'ring-4 ring-white',
  shot: 'size-full object-cover',
  glyph: 'size-[58%] text-white drop-shadow-[0_3px_0_rgb(0_0_0/0.25)]',
  number:
    'text-[calc(var(--vote-card)*0.52)] leading-none font-black text-white [text-shadow:0_4px_0_rgb(0_0_0/0.25)]',
  unit: 'absolute inset-x-0 bottom-[8%] text-center text-xs font-extrabold tracking-widest text-white/80 uppercase',
  label: 'text-center text-lg font-extrabold text-white sm:text-2xl',
  strip: 'w-full px-2 py-1 text-center text-sm font-extrabold text-white sm:text-base',
  avatarBox:
    'pointer-events-none absolute inset-x-0 bottom-full mb-2 flex flex-wrap items-end justify-center -space-x-1.5',
  avatarRing: 'shadow-[0_0.25rem_0_rgb(0_0_0/0.3)]',
  avatarName: 'absolute top-full mt-1 text-xs font-extrabold text-white/80',
  timer:
    'grid min-w-16 place-items-center rounded-full bg-play-lift px-5 py-2 text-3xl leading-none font-black tabular-nums text-white ring-1 ring-white/20',
  timerLow: 'animate-pulse',
  hint: 'golf-vote-title max-w-xl px-6 py-2 text-center text-base font-bold text-white/80',
  foot: 'flex flex-col items-center gap-3',
  actions: 'flex flex-wrap items-center justify-center gap-3',
  button:
    'min-h-12 rounded-full bg-play-lift px-8 text-base font-extrabold text-white shadow-[0_0.25rem_0_rgb(0_0_0/0.3)] ring-1 ring-white/20 transition-[filter,translate] hover:-translate-y-0.5 hover:brightness-125 disabled:pointer-events-none disabled:opacity-50',
  buttonMain: 'bg-[var(--play-key)]!',
}

/**
 * Session progress of a launch vote, over any vote screen
 * @type {Record<string, string>}
 */

export const PLAY_VOTE_PROGRESS = {
  root: 'flex w-full max-w-sm flex-col items-center gap-2 px-4',
  bar: 'flex w-full gap-1.5',
  segment: 'h-1.5 flex-1 rounded-full bg-white/25 transition-colors duration-300',
  done: 'bg-white',
  text: 'text-xs font-extrabold tracking-widest text-white/80 uppercase',
} as const

// Sticker block of the game's own HUD, the skin comes from the data-hud on the root
const BLOCK = 'play-hud-block'

/**
 * Launch vote of the games with a HUD: the same sticker blocks over the game ground
 * @type {VoteLook}
 */

export const PLAY_VOTE_HUD: VoteLook = {
  ...PLAY_VOTE,
  root: 'play-room fixed inset-0 z-80 overflow-y-auto text-white select-none',
  title: `${BLOCK} px-10 py-4 text-center text-4xl font-black tracking-tight text-[var(--play-ink)] sm:text-5xl`,
  lead: 'text-center text-base font-bold text-white/80 sm:text-lg',
  // Cards also follow the height so two rows fit a short window
  deck: 'relative flex w-full flex-col items-center py-2 [--vote-card:clamp(4.5rem,min(12vw,14dvh),11rem)] [--vote-gap:clamp(1rem,3vw,3rem)]',
  // Two lines kept so a long hint never moves the buttons
  hint: 'min-h-12 max-w-xl px-6 py-2 text-center text-base font-bold text-white/80',
  face: `${BLOCK} relative grid aspect-square w-full place-items-center overflow-hidden transition-[filter,translate] duration-150 group-hover/card:-translate-y-1 group-focus-visible/card:ring-4 group-focus-visible/card:ring-white group-data-[picked=true]/card:bg-[var(--hud-chip)]! group-data-[picked=true]/card:-translate-y-1`,
  faceOn: '',
  faceFramed: '',
  glyph: 'size-[58%] text-[var(--play-ink-soft)]',
  number: 'text-[calc(var(--vote-card)*0.52)] leading-none font-black text-[var(--play-ink-soft)]',
  unit: 'absolute inset-x-0 bottom-[8%] text-center text-xs font-extrabold tracking-widest text-[var(--play-ink-faint)] uppercase',
  avatarRing: '',
  timer: `${BLOCK} grid min-w-16 place-items-center px-5 py-2 text-3xl leading-none font-black tabular-nums text-[var(--play-ink-soft)]`,
  button: `${BLOCK} min-h-12 px-8 text-base font-extrabold text-[var(--play-ink)] transition-[filter,translate] hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50`,
  buttonMain: 'bg-[var(--hud-chip)]!',
}
