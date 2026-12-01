/**
 * Segmented styles
 * @type {Record<string, string>}
 */

export const SEGMENTED_STYLES = {
  group:
    'flex max-w-full items-center gap-1 overflow-x-auto rounded-[var(--radius-lg)] glass-soft p-1',
  option:
    'min-h-11 shrink-0 rounded-[calc(var(--radius-lg)-0.25rem)] px-2.5 py-1.5 text-xs font-semibold md:min-h-0 md:px-3 whitespace-nowrap transition-colors',
  full: 'w-full',
  optionFull: 'flex-1 text-center',
  selected: 'bg-[var(--color-brand-600)] text-[var(--color-on-brand)]',
  idle: 'text-[var(--color-ink-subtle)] hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
} as const

/**
 * Segmented switch of Memora Play: one nested group, the pick lifted
 * @type {Record<string, string>}
 */

export const SEGMENTED_PLAY = {
  group: 'flex w-full items-center gap-1 rounded-[var(--radius-lg)] bg-play-nest p-1',
  option:
    'min-h-10 flex-1 rounded-[var(--radius-md)] px-3 py-1.5 text-center text-sm font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[var(--play-key)]',
  // Phone: equal cells, glyph over the label. From md: hugs its content, glyph beside the label
  groupInline: 'grid w-full auto-cols-fr grid-flow-col md:flex md:w-fit md:max-w-full',
  optionInline:
    'inline-flex min-w-0 flex-col items-center justify-center gap-1 md:flex-row md:gap-2 md:px-5',
  inlineLabel: 'max-w-full truncate text-xs md:text-sm',
  selected: 'bg-play-press text-[var(--play-ink)]',
  idle: 'text-[var(--play-ink-soft)] hover:bg-play-nest hover:text-[var(--play-ink)]',
} as const

/**
 * Checkbox and switch styles
 * @type {Record<string, string>}
 */

export const TOGGLE_STYLES = {
  row: 'flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-2 text-sm',
  // Exclusive states
  track:
    'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-[var(--motion-duration-panel)]',
  trackOff: 'bg-[var(--color-track-off)]',
  trackOn: 'bg-[var(--color-brand-600)]',
  trackSuccess: 'bg-[var(--color-success)]',
  trackDanger: 'bg-[var(--color-danger)]',
  knob: 'inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[var(--color-knob)] shadow-[var(--shadow-sm)] transition-transform duration-[var(--motion-duration-panel)] motion-reduce:transition-none',
  knobOff: 'translate-x-1',
  knobOn: 'translate-x-6',
  knobGlyph: 'h-2.5 w-2.5',
  checkbox:
    'flex h-4 w-4 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border transition-colors',
  checkboxOff: 'border-[var(--color-border-strong)] bg-[var(--color-surface-raised)]',
  checkboxOn:
    'border-[var(--color-brand-600)] bg-[var(--color-brand-600)] text-[var(--color-on-brand)]',
} as const

/**
 * Tri-state switch styles — one track holding a denied
 * @type {Record<string, string>}
 */

export const TRI_TOGGLE_STYLES = {
  group:
    'inline-flex shrink-0 items-center gap-0.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-0.5',
  slot: 'flex h-6 w-7 items-center justify-center rounded-full text-[var(--color-ink-subtle)] transition-colors',
  slotIdle: 'hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]',
  glyph: 'h-3.5 w-3.5',
  denied: 'bg-[var(--color-danger)] text-[var(--color-on-solid)]',
  inherited: 'bg-[var(--color-neutral)] text-[var(--color-on-solid)]',
  allowed: 'bg-[var(--color-success)] text-[var(--color-on-solid)]',
  disabled: 'pointer-events-none opacity-50',
} as const
