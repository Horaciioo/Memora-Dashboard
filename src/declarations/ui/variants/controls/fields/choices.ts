/**
 * Visible choice list styles
 * @type {Record<string, string>}
 */

export const CHOICE_LIST_STYLES = {
  group: 'flex min-w-0 flex-col gap-1.5',
  row: 'flex min-h-11 cursor-pointer items-center gap-3 rounded-[var(--radius-md)] px-3 text-sm text-[var(--color-ink)] transition-colors hover:bg-[var(--color-hover)] has-[:focus-visible]:bg-[var(--color-hover)] has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60',
  rowInvalid: 'bg-[var(--color-danger-soft)]',
  // Native input stays for the keyboard
  input: 'peer sr-only',
  mark: 'flex size-5 shrink-0 items-center justify-center border border-[var(--color-field-border-strong)] bg-[var(--color-field)] transition-colors peer-checked:border-[var(--color-brand-600)] peer-checked:bg-[var(--color-brand-600)] peer-checked:[&>span]:opacity-100',
  markRadio: 'rounded-full',
  markCheck: 'rounded-[var(--radius-sm)]',
  // Dot of a radio, tick of a box
  dot: 'size-2 rounded-full bg-[var(--color-on-brand)] opacity-0',
  tick: 'mb-0.5 h-2.5 w-1.5 rotate-45 border-r-2 border-b-2 border-[var(--color-on-brand)] opacity-0',
  label: 'min-w-0 flex-1',
} as const

/**
 * Tag input styles
 * @type {Record<string, string>}
 */

export const TAGS_STYLES = {
  field:
    'flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-field-border)] bg-[var(--color-field)] px-2 py-1.5',
  tag: 'inline-flex items-center gap-1 rounded-full bg-[var(--color-brand-600)] px-2.5 py-0.5 text-xs text-[var(--color-on-brand)]',
  input:
    'min-w-24 flex-1 bg-transparent px-1 text-sm text-[var(--color-on-field)] outline-none placeholder:text-[var(--color-on-field-subtle)]',
  remove: 'opacity-70 transition-opacity hover:opacity-100',
} as const

/**
 * Option mark styles
 * @type {Record<string, string>}
 */

export const OPTION_MARK_STYLES = {
  priority: 'inline-flex shrink-0 items-center leading-none',
  emoji: 'shrink-0 text-base leading-none',
  glyph: 'h-4 w-4 shrink-0',
} as const
