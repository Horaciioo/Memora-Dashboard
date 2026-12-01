import { PROPERTY_LABEL } from '@/declarations/ui/variants/controls'

/**
 * Seal classes
 * @type {Record<string, string>}
 */

export const SEAL_BLOCK = {
  glyph:
    'h-6 w-24 shrink-0 text-[var(--color-ink-subtle)] transition-colors group-hover:text-[var(--color-ink-accent)]',
  chain: 'opacity-60 transition-opacity duration-[var(--motion-duration-panel)]',
  chainOpen: 'opacity-20',
  // Each half slides away from the lock once the shackle lets go
  chainSide: 'transition-transform duration-[var(--motion-duration-panel)]',
  chainSlackLeft: '-translate-x-[3px]',
  chainSlackRight: 'translate-x-[3px]',
  lock: 'transition-transform duration-[var(--motion-duration-panel)]',
  body: 'fill-[var(--color-surface-sunken)]',
  trigger:
    'glyph-danger group inline-flex items-center gap-1.5 text-left text-[var(--color-danger)] underline-offset-4 hover:underline disabled:pointer-events-none disabled:opacity-60',
  icon: 'h-4 w-4 shrink-0',
  hint: 'text-sm font-medium',
  value: 'flex flex-wrap items-center gap-2',
  window:
    'inline-flex items-center gap-1.5 rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-0.5 text-micro text-[var(--color-ink-subtle)]',
} as const

/**
 * Enrolment classes
 * @type {Record<string, string>}
 */

export const TWO_FACTOR_BLOCK = {
  layout: 'flex flex-col gap-5 sm:flex-row sm:items-start',
  qr: 'shrink-0 self-center rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-scan-ground)] p-3 [&>svg]:h-40 [&>svg]:w-40',
  aside: 'flex min-w-0 flex-1 flex-col gap-3',
  secret:
    'flex items-center justify-between gap-2 rounded-[var(--radius-md)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-sunken)] px-3 py-2 font-[family-name:var(--font-mono)] text-sm tracking-wide break-all',
  codes: 'grid grid-cols-2 gap-1.5 sm:grid-cols-3',
  code: 'rounded-[var(--radius-sm)] bg-[var(--color-surface-sunken)] px-2 py-1 text-center font-[family-name:var(--font-mono)] text-xs tracking-wide',
  codeSpent: 'line-through opacity-40',
  digits:
    'w-full rounded-[var(--radius-md)] border border-[var(--color-field-border)] bg-[var(--color-field)] px-3 py-2 text-center font-[family-name:var(--font-mono)] text-lg tracking-wide text-[var(--color-on-field)] transition-colors hover:border-[var(--color-field-border-strong)]',
  panel: 'flex flex-col gap-4',
  field: 'flex flex-col gap-1.5',
  fieldLabel: PROPERTY_LABEL,
  lead: 'text-sm text-[var(--color-ink-subtle)]',
  heading: 'text-xs font-semibold',
  note: 'text-xs text-[var(--color-ink-subtle)]',
  error: 'text-xs text-[var(--color-danger)]',
  footer: 'flex justify-end gap-2',
} as const

/**
 * Glyph-led rows of the security tab
 * @type {Record<string, string>}
 */

export const SECURITY_LIST = {
  list: '-my-1 divide-y divide-[var(--color-border-strong)]',
  row: 'flex items-center gap-3.5 py-3',
  glyph: 'h-9 w-9 shrink-0',
  body: 'min-w-0 flex-1 space-y-0.5',
  title: 'flex flex-wrap items-center gap-2 text-sm font-bold tracking-tight',
  current: 'text-xs font-semibold text-[var(--color-success)]',
  meta: 'flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--color-ink-subtle)]',
  link: 'w-fit max-w-full truncate text-[11px] italic hover:underline',
  actions: 'flex shrink-0 items-center gap-2',
  time: 'shrink-0 text-xs text-[var(--color-ink-subtle)] tabular-nums',
  status: 'inline-flex items-center gap-1.5 text-xs font-semibold',
  on: 'text-[var(--color-success)]',
  off: 'glyph-danger text-[var(--color-danger)]',
  statusGlyph: 'h-4 w-4 shrink-0',
  footer:
    'mt-3 flex flex-col gap-2 border-t border-[var(--color-border)] pt-4 sm:flex-row *:flex-1',
} as const
