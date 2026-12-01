import { EMPTY_VALUE } from '@/declarations/ui/variants/controls/fields/property'

/**
 * Collapsed colour field
 * @type {Record<string, string>}
 */

export const COLOUR_FIELD_STYLES = {
  trigger:
    'flex w-full items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-field-border)] bg-[var(--color-field)] px-3 py-2 text-left text-sm text-[var(--color-on-field)] transition-colors hover:border-[var(--color-field-border-strong)] disabled:pointer-events-none disabled:opacity-60',
  swatch:
    'h-5 w-5 shrink-0 rounded-[var(--radius-sm)] border border-[var(--color-field-border-strong)] bg-[var(--color-surface-sunken)]',
  code: 'font-mono uppercase',
  placeholder: `normal-case font-sans ${EMPTY_VALUE}`,
  dialog: 'flex flex-col gap-3',
} as const

/**
 * Free colour wheel styles
 * @type {Record<string, string>}
 */

export const COLOUR_WHEEL_STYLES = {
  root: 'flex flex-col items-center gap-4',
  wheel:
    'relative size-52 cursor-crosshair touch-none rounded-full bg-[radial-gradient(circle,white,transparent_70%),conic-gradient(red,yellow,lime,cyan,blue,magenta,red)] shadow-[var(--shadow-sm)]',
  knob: 'pointer-events-none absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[var(--shadow-md)]',
  slider: 'h-3 w-52 cursor-pointer appearance-none rounded-full',
} as const

/**
 * Colour swatches styles
 * @type {Record<string, string>}
 */

export const COLOUR_SWATCH_STYLES = {
  wrapper: 'flex flex-col items-start gap-3',
  grid: 'grid grid-cols-6 gap-2',
  swatch:
    'size-9 rounded-full border border-[var(--color-border)] transition-transform hover:scale-110 disabled:pointer-events-none disabled:opacity-60',
  selected:
    'ring-2 ring-[var(--color-pick)] ring-offset-2 ring-offset-[var(--color-surface-raised)]',
} as const

/**
 * Sanction colour picker styles
 * @type {Record<string, string>}
 */

export const SANCTION_COLOUR_PICKER = {
  row: 'flex flex-wrap items-center gap-x-4 gap-y-2',
  label: 'w-32 shrink-0 text-sm font-semibold',
  swatches: 'flex flex-wrap items-center gap-2',
  swatch:
    'size-7 rounded-full border border-[var(--color-border)] transition-transform hover:scale-110',
  reset:
    'rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold hover:bg-[var(--color-hover)]',
  on: 'ring-2 ring-[var(--color-pick)] ring-offset-2 ring-offset-[var(--color-surface-raised)]',
} as const
