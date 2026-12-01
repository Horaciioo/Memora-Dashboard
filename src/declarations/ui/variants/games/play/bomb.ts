import { NOTE, RESULT, SETUP_FIRE } from '@/declarations/ui/variants/games/play/shared'
import { setupStyles } from '@/declarations/ui/variants/games/play/setupStyles'

/**
 * Bomb Party board: letters column, the bomb ringed by its players
 * @type {Record<string, string>}
 */

/**
 * Row of lives shared by the games: hearts that pop when won and empty when lost
 * @type {Record<string, string>}
 */

export const PLAY_HEARTS = {
  hearts: 'relative flex items-center gap-0.5',
  heartsMax: 'play-hearts-max',
  heartCell: 'relative grid',
  heartShine: 'play-heart-shine',
  heartGain: 'play-heart-gain',
  heartLose: 'play-heart-lose',
  heartBurst: 'play-heart-burst',
  heartTag: 'play-heart-tag',
  heart: 'size-6 drop-shadow-[0_2px_4px_rgb(0_0_0/0.35)]',
  heartOn: 'text-[var(--play-heart)]',
  heartOff: 'text-[var(--play-ink-faint)] opacity-50',
  // Small row under a golf bumper
  heartsSmall: 'pointer-events-none select-none',
  heartSmall: 'size-4 drop-shadow-[0_1px_2px_rgb(0_0_0/0.35)]',
}

export const BOMB_BOARD = {
  board:
    'relative flex min-h-[min(40rem,100dvh)] flex-1 flex-col items-center justify-center gap-3 px-4 pt-28 pb-6',
  figure:
    'play-figure play-figure-fire text-[11rem] leading-none font-black tabular-nums sm:text-[14rem]',
  // Bonus letters, a plate set aside on the left
  fuseTrack: 'block h-3 w-36 overflow-hidden rounded-full bg-[var(--play-bomb-shell-deep)]',
  fuseBar: 'play-bomb-fuse block h-full rounded-full',
  letters:
    'play-hud-block pointer-events-auto absolute top-1/2 left-7 flex -translate-y-1/2 flex-col gap-2 p-3 max-md:inset-x-3 max-md:top-auto max-md:bottom-3 max-md:right-3 max-md:translate-y-0',
  lettersGrid: 'flex flex-col gap-1 max-md:flex-row max-md:flex-wrap max-md:justify-center',
  letter:
    'grid size-6 place-items-center rounded-md bg-[var(--play-chip)] text-xs font-extrabold transition-opacity duration-[var(--motion-duration-fast)]',
  letterFree: 'text-[var(--play-ink)]',
  // Used: struck through and faded
  letterUsed:
    'text-[var(--play-ink-faint)] line-through decoration-2 decoration-[var(--play-bomb)] opacity-45',
  // Clear of the dock at the bottom
  stage: 'flex w-full min-w-0 flex-col items-center gap-4',
  // Square table, seats on an orbit
  table: 'play-bomb-table relative aspect-square w-[min(34rem,50dvh,92vw)] shrink-0',
  center: 'absolute top-1/2 left-1/2 w-[36%] -translate-x-1/2 -translate-y-1/2',
  bomb: 'play-bomb',
  bombBlast: 'play-bomb-blast',
  bombArt: 'block h-auto w-full',
  bombTremble: 'play-bomb-tremble',
  heatTint: 'play-bomb-heat',
  sparkGrow: 'play-bomb-spark-grow',
  shockwave: 'play-bomb-shockwave',
  debris: 'play-bomb-debris',
  prompt:
    'absolute top-[59%] left-[48%] -translate-x-1/2 -translate-y-1/2 text-[clamp(1.5rem,6cqi,3rem)] leading-none font-black tracking-wider text-[var(--play-on-art)] uppercase',
  spark: 'play-bomb-spark',
  arrow: 'play-bomb-arrow',
  seat: 'play-bomb-seat flex w-28 flex-col items-center gap-1 text-center transition-opacity duration-[var(--motion-duration-panel)]',
  seatTurn: 'play-bomb-seat-turn',
  seatOut: 'opacity-40 grayscale',
  seatBlast: 'play-bomb-shake play-bomb-hit',
  seatNote: NOTE,
  ...PLAY_HEARTS,
  // Live typing under the player on turn
  draft:
    'max-w-36 truncate rounded-lg bg-[var(--play-chip)] px-2 py-0.5 text-sm font-extrabold tracking-wide text-[var(--play-ink)] uppercase',
  draftMiss: 'text-[var(--color-danger)] line-through',
  // Last word a player got through, kept until the next one
  lastWord:
    'max-w-36 truncate rounded-lg bg-[var(--play-chip)] px-2 py-0.5 text-sm font-extrabold tracking-wide text-[var(--play-ink-soft)] uppercase',
  missReason: 'text-[0.7rem] font-bold text-[var(--color-danger)]',
  // Phone: the key under the field, full width
  form: 'flex w-full max-w-md flex-col items-stretch gap-2 sm:flex-row sm:items-center',
  input:
    'min-w-0 flex-1 rounded-xl bg-[var(--play-chip)] px-4 py-3 text-center text-lg font-extrabold tracking-wide text-[var(--play-ink)] uppercase placeholder:font-normal placeholder:normal-case placeholder:text-[var(--play-ink-faint)] focus:bg-[var(--play-panel-strong)] focus:outline-none',
  // Final screen
  result: RESULT,
} as const

// Idle chip of a difficulty, faded; picked one raised
const LEVEL_CHIP =
  'min-h-11 rounded-[var(--radius-md)] px-3.5 text-sm font-semibold tabular-nums transition-[opacity,box-shadow] duration-[var(--motion-duration-fast)]'

/**
 * Setup chip of a Bomb Party difficulty
 * @param {string} colour - Fill and ink classes
 * @param {string} raised - Shadow of the picked chip
 * @return {{ idle: string, on: string }} - Classes
 */

const levelChip = (colour: string, raised: string) => ({
  idle: `${LEVEL_CHIP} ${colour} opacity-55 hover:opacity-90`,
  on: `${LEVEL_CHIP} ${colour} opacity-100 ${raised}`,
})

/**
 * Colour of each Bomb Party difficulty button
 * @type {Record<string, { idle: string, on: string }>}
 */

export const BOMB_LEVEL_CHIPS = {
  beginner: levelChip(
    'bg-[var(--play-level-beginner)] text-[var(--play-level-light-ink)]',
    'shadow-[0_0.2rem_0_color-mix(in_srgb,var(--play-level-beginner)_55%,black)]'
  ),
  easy: levelChip(
    'bg-[var(--play-level-easy)] text-[var(--play-level-light-ink)]',
    'shadow-[0_0.2rem_0_color-mix(in_srgb,var(--play-level-easy)_55%,black)]'
  ),
  medium: levelChip(
    'bg-[var(--play-level-medium)] text-[var(--play-level-dark-ink)]',
    'shadow-[0_0.2rem_0_color-mix(in_srgb,var(--play-level-medium)_55%,black)]'
  ),
  hard: levelChip(
    'bg-[var(--play-level-hard)] text-[var(--play-level-dark-ink)]',
    'shadow-[0_0.2rem_0_color-mix(in_srgb,var(--play-level-hard)_55%,black)]'
  ),
  extreme: levelChip(
    'bg-[var(--play-level-extreme)] text-[var(--play-level-light-ink)]',
    'shadow-[0_0.2rem_0_color-mix(in_srgb,var(--play-level-extreme)_55%,black)]'
  ),
} as const

/**
 * Setup drawer of a new Bomb Party game
 * @type {PlaySetupStyles}
 */

export const BOMB_SETUP = setupStyles(SETUP_FIRE)
