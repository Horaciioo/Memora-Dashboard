/**
 * Maturity tag styles
 * @type {Record<string, string>}
 */

export const MATURITY_STYLES = {
  // Solid box, white word, a star on the right edge
  tag: 'relative isolate inline-flex shrink-0 items-center overflow-hidden rounded-[0.45rem] pt-[0.34rem] pr-3 pb-[0.3rem] pl-2 text-[0.625rem] leading-none font-bold tracking-[0.14em] text-white uppercase shadow-[0_1px_2px_rgb(0_0_0/0.18)] [text-shadow:0_1px_0_rgb(0_0_0/0.18)]',
  // Rail size keeps a line of navigation wider than its tag
  compact: 'rounded-[0.35rem] pt-[0.24rem] pr-2 pb-[0.2rem] pl-1.5 text-[0.5rem] tracking-[0.1em]',
  // Four-pointed star, never on the very corner
  star: 'pointer-events-none absolute top-[2px] right-[7%] h-[0.4rem] w-[0.4rem] text-white/90',
  // Softer light over the top half
  sheen:
    'pointer-events-none absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-white/25 to-transparent',
  fills: {
    alpha: 'bg-gradient-to-br from-slate-500 to-slate-700',
    beta: 'bg-gradient-to-br from-[var(--color-brand-700)] to-[var(--color-brand-800)]',
    // Same gold as the news cards, the star in white to show on it
    new: 'bg-gradient-to-br from-[var(--color-gold-100)] via-[var(--color-gold-300)] to-[var(--color-gold-400)] text-black [text-shadow:none] ring-1 ring-inset ring-[var(--color-gold-400)]/40 [&>svg]:text-white',
    deprecated: 'bg-gradient-to-br from-red-600 to-red-800',
  },
  link: 'transition-[transform,filter] hover:-translate-y-px hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  // Tag column of one width, so every meaning starts at the same place
  list: 'flex flex-col gap-4',
  row: 'grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-4 text-sm',
  meaning: 'text-[var(--color-ink-subtle)]',
  rule: 'h-px w-full bg-[var(--color-border)]',
  actions: 'flex flex-col gap-4',
} as const

/**
 * Change mark styles
 * @type {Record<string, string>}
 */

export const DELTA_MARK = {
  wrap: 'inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums',
  glyph: 'h-3.5 w-3.5',
} as const
