/**
 * Centred title of every dialog and drawer
 * @type {Record<string, string>}
 */

export const MODAL_HEADER = {
  root: 'relative flex shrink-0 flex-col items-center gap-3 px-14 pt-7 pb-5 text-center sm:px-16',
  close: 'absolute top-3 right-3',
  glyph:
    'flex size-12 items-center justify-center rounded-full bg-[var(--color-surface-sunken)] text-[var(--color-ink)]',
  glyphIcon: 'size-6',
  title: 'min-w-0 text-lg leading-tight font-bold tracking-wide text-balance uppercase',
} as const

/**
 * Dialog styles
 * @type {Record<string, string>}
 */

export const DIALOG_STYLES = {
  overlay:
    'overlay-enter fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-scrim)] p-4 backdrop-blur-sm sm:p-6',
  panel:
    'surface-enter relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--glass-line)] bg-[var(--color-surface-raised)]/90 shadow-[var(--shadow-lg)] backdrop-blur-2xl backdrop-saturate-150',
  // Line under the banner
  subheader: 'px-5 pt-4 sm:px-8',
  body: 'flex-1 overflow-y-auto border-t border-[var(--color-border)] px-5 py-5 sm:px-8 sm:py-6',
  // Tabs already rule the top
  bodyFlush: 'border-t-0 pt-1',
  footer:
    'flex flex-wrap items-center justify-end gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface-sunken)]/40 px-5 py-3 sm:px-8 sm:py-4',
} as const

/**
 * Panel width per dialog size
 * @type {Record<string, string>}
 */

export const DIALOG_SIZES = {
  xs: 'sm:max-w-xs',
  sm: 'sm:max-w-sm',
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-3xl',
  xl: 'sm:max-w-5xl',
} as const

export type DialogSize = keyof typeof DIALOG_SIZES
