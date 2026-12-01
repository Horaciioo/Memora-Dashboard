/**
 * Value followed by its copy glyph
 * @type {Record<string, string>}
 */

export const COPY_VALUE = {
  root: 'inline-flex items-center gap-1.5',
  button:
    'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--color-ink-subtle)] transition-colors hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  glyph: 'h-3.5 w-3.5',
} as const

/**
 * Button styles
 * @type {Record<string, string>}
 */

export const BUTTON_STYLES = {
  base: 'inline-flex min-h-11 shrink-0 items-center justify-center gap-2 text-sm font-semibold md:min-h-0 transition-[background-color,border-color,color,filter] duration-[var(--motion-duration-fast)] disabled:pointer-events-none disabled:opacity-50',
  primary:
    'rounded-[var(--radius-md)] md:rounded-full bg-[var(--color-brand-600)] px-4 py-2 text-[var(--color-on-brand)] hover:bg-[var(--color-brand-700)] active:brightness-95',
  secondary:
    'rounded-[var(--radius-md)] md:rounded-full border border-[var(--color-border-strong)] bg-[var(--color-background)] px-3 py-2 hover:bg-[var(--color-surface-sunken)]',
  // Same box as the toolbar's icon buttons and menus
  toolbar:
    'h-9 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 hover:border-[var(--color-border-strong)]',
  ghost:
    'rounded-[var(--radius-md)] md:rounded-full px-3 py-2 text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  // Hover deepens
  success:
    'rounded-[var(--radius-md)] md:rounded-full bg-[var(--color-success)] px-4 py-2 text-[var(--color-on-solid)] hover:brightness-90',
  danger:
    'rounded-[var(--radius-md)] md:rounded-full bg-[var(--color-danger)] px-4 py-2 text-[var(--color-on-solid)] hover:brightness-90',
  // 44px hit area on touch
  icon: 'h-9 w-9 min-h-11 min-w-11 rounded-full p-0 text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)] md:min-h-0 md:min-w-0',
  link: 'min-h-0 p-0 text-[var(--color-ink-accent)] underline-offset-2 hover:underline',
  // Memora Play keys, painted in play/arcade.css
  arcade: 'play-key px-5 py-3 text-base! font-bold!',
  arcadeGhost: 'play-key play-key-ghost px-5 py-3 text-base! font-bold!',
  // Compact keys of the dock bubbles
  arcadeSmall: 'play-key px-3.5 py-1.5 text-sm! font-bold!',
  arcadeDangerSmall: 'play-key play-key-danger px-3.5 py-1.5 text-sm! font-bold!',
  arcadeGhostSmall: 'play-key play-key-ghost px-3.5 py-1.5 text-sm! font-bold!',
  // No fill, no depth: text on the room
  arcadeText:
    'rounded-xl px-5 py-3 text-base! font-bold! text-[var(--play-ink-soft)] hover:bg-[var(--play-chip)] hover:text-[var(--play-ink)]',
  arcadeHero: 'play-key play-key-hero px-6 py-4 text-lg! font-extrabold!',
  arcadeOrange: 'play-key play-key-orange px-5 py-3 text-base! font-bold!',
  arcadeDanger: 'play-key play-key-danger px-5 py-3 text-base! font-bold!',
  // Square footprint for a label-less button
  square: 'h-9 w-9 min-h-11 min-w-11 shrink-0 p-0 md:min-h-0 md:min-w-0',
} as const

export type ButtonVariant = keyof Omit<typeof BUTTON_STYLES, 'base'>

/**
 * Play key, locked quietly while it works
 * @param {ButtonVariant} variant - Button variant
 * @return {boolean} - Arcade key
 */

export const isArcadeVariant = (variant: ButtonVariant): boolean => variant.startsWith('arcade')
