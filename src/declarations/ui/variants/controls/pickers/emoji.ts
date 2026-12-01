/**
 * Emoji picker styles — a bare glyph opening the catalogue
 * @type {Record<string, string>}
 */

export const EMOJI_PICKER_STYLES = {
  trigger:
    'flex h-9 w-9 shrink-0 items-center justify-center bg-transparent transition-transform hover:scale-110 disabled:pointer-events-none disabled:opacity-50',
  glyph: 'text-2xl leading-none',
  icon: 'h-5 w-5 text-[var(--color-ink-subtle)]',
  invalid: 'text-[var(--color-danger)]',
} as const

/**
 * Emoji catalogue styles — bare glyphs on the surface
 * @type {Record<string, string>}
 */

export const EMOJI_DIALOG_STYLES = {
  body: 'flex flex-col gap-5',
  family: 'flex flex-col gap-2',
  familyName: 'text-micro font-semibold tracking-wide text-[var(--color-ink-subtle)] uppercase',
  grid: 'grid grid-cols-8 gap-1 sm:grid-cols-10 lg:grid-cols-12',
  cell: 'flex h-9 w-full items-center justify-center rounded-[var(--radius-sm)] bg-transparent text-xl leading-none transition-transform hover:scale-125',
  cellSelected: 'scale-110',
  tally: 'text-xs text-[var(--color-ink-subtle)] tabular-nums',
  empty: 'py-8 text-center text-sm text-[var(--color-ink-subtle)]',
  footer: 'flex w-full min-w-0 items-center gap-2',
  search: 'min-w-0 flex-1',
} as const
