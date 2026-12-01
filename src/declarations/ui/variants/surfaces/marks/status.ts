/**
 * Status styles
 * @type {Record<string, string>}
 */

export const STATUS_STYLES = {
  base: 'inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap',
  icon: 'size-3.5 shrink-0',
  // Done or past
  muted: 'opacity-70',
} as const

/**
 * Pastel fill of the accent, ink text
 * @type {string}
 */

export const PASTEL_TAG =
  'inline-flex w-fit items-center rounded-md bg-[color-mix(in_srgb,var(--accent)_58%,var(--color-surface))] px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-[var(--color-ink)]'
