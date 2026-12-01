/**
 * Loading bar classes
 * @type {Record<string, string>}
 */

export const LOADING_BAR = {
  track: 'pointer-events-none fixed inset-x-0 top-0 z-[90] h-0.5 overflow-hidden',
  runner:
    'loading-bar-run absolute inset-y-0 w-2/5 rounded-full bg-linear-to-r from-transparent via-[var(--color-brand-500)] to-transparent',
} as const

/**
 * Splash screen classes
 * @type {Record<string, string>}
 */

export const SPLASH = {
  overlay: 'splash cursor-pointer select-none',
  ground: 'splash-ground pointer-events-none absolute inset-0 overflow-hidden',
  stage: 'splash-stage absolute inset-0 grid place-items-center',
  halo: 'splash-halo pointer-events-none',
  brain: 'splash-brain relative',
  piece: 'splash-piece absolute',
} as const
