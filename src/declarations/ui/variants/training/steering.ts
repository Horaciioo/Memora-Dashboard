/**
 * Promotion state box
 * @type {Record<string, string>}
 */

export const STEERING_STYLES = {
  // Two halves & middle divider
  halves:
    'grid grid-cols-1 divide-y divide-[var(--color-border)] sm:grid-cols-2 sm:divide-x sm:divide-y-0',
  half: 'flex items-center justify-center gap-2 px-4 py-3 text-sm',
  label: 'text-[var(--color-ink-subtle)]',
} as const
