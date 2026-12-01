/**
 * Info hint styles
 * @type {Record<string, string>}
 */

export const INFO_HINT = {
  // Info marks only exist from md up
  wrapper: 'group/info relative hidden shrink-0 md:inline-flex',
  trigger:
    'inline-flex items-center justify-center rounded-full transition-colors duration-[var(--motion-duration-fast)]',
  triggerTone:
    'text-[var(--color-ink-subtle)] hover:text-[var(--color-ink-accent)] focus-visible:text-[var(--color-ink-accent)]',
  icon: 'h-4 w-4',
  // Shown on hover or focus
  pop: 'invisible absolute top-[calc(100%+0.5rem)] z-[60] w-max max-w-64 translate-y-1 rounded-[var(--radius-md)] border border-[var(--color-border)] glass-panel px-2.5 py-1.5 text-left text-xs leading-snug font-normal tracking-normal text-[var(--color-ink)] normal-case opacity-0 shadow-[var(--shadow-md)] transition-[opacity,transform,visibility] duration-[var(--motion-duration-fast)] group-focus-within/info:visible group-focus-within/info:translate-y-0 group-focus-within/info:opacity-100 group-hover/info:visible group-hover/info:translate-y-0 group-hover/info:opacity-100 motion-reduce:transition-none',
  // Exclusive anchors
  popCenter: 'left-1/2 -translate-x-1/2',
  popStart: '-left-2',
} as const

/**
 * Instant label pointing at its glyph
 * @type {Record<string, string>}
 */

export const TIP = {
  wrapper: 'group/tip relative inline-flex shrink-0',
  // Hover only, a touch screen never draws it
  pop: 'pointer-events-none invisible absolute bottom-[calc(100%+0.5rem)] left-1/2 z-[60] -translate-x-1/2 translate-y-1 rounded-[var(--radius-sm)] bg-[var(--color-ink)] px-2 py-1 text-xs leading-none font-semibold tracking-normal whitespace-nowrap text-[var(--color-surface-raised)] normal-case opacity-0 shadow-[var(--shadow-md)] transition-[opacity,transform,visibility] duration-75 group-focus-within/tip:visible group-focus-within/tip:translate-y-0 group-focus-within/tip:opacity-100 group-hover/tip:visible group-hover/tip:translate-y-0 group-hover/tip:opacity-100 motion-reduce:transition-none [@media(hover:none)]:hidden',
  arrow:
    'absolute top-full left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[var(--color-ink)]',
  // Same bubble drawn on the body, centred above its anchor
  floating:
    'pointer-events-none fixed z-[90] -translate-x-1/2 rounded-[var(--radius-sm)] bg-[var(--color-ink)] px-2 py-1 text-xs leading-none font-semibold tracking-normal whitespace-nowrap text-[var(--color-surface-raised)] normal-case shadow-[var(--shadow-md)]',
  floatingAbove: '-translate-y-full',
  // Under its anchor, near the window top
  arrowBelow:
    'absolute bottom-full left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rotate-45 bg-[var(--color-ink)]',
} as const

/**
 * Glyph unfolding into its words styles
 * @type {Record<string, string>}
 */

export const REVEAL_MARK = {
  root: 'group inline-flex items-center gap-1.5 rounded-full text-sm font-semibold outline-none',
  glyph: 'h-4 w-4 shrink-0',
  // Track grows from nothing
  track:
    'grid grid-cols-[0fr] transition-[grid-template-columns] duration-[var(--motion-duration-panel)] ease-out group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] motion-reduce:transition-none',
  text: 'overflow-hidden whitespace-nowrap not-italic',
} as const
