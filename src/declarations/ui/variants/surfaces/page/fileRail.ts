/**
 * Identity box head & way back
 * @type {Record<string, string>}
 */

export const FILE_RAIL = {
  head: 'flex items-center gap-3 px-4 pt-3 text-left md:flex-col md:gap-1 md:pt-3 md:text-center',
  // Name over its identifier
  identity: 'flex min-w-0 flex-col items-start gap-1 md:items-center',
  name: 'text-lg font-bold tracking-tight break-words',
  back: 'absolute top-1/2 left-0 hidden -translate-y-1/2 cursor-pointer items-center md:flex gap-2 py-2 min-[90rem]:w-[21rem] min-[90rem]:justify-center text-sm font-semibold text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]',
  // Arrow alone beside wide strips
  backLabel: 'sr-only min-[90rem]:not-sr-only',
  // Under the tabs on a phone
  backInline:
    '-mb-4 flex cursor-pointer items-center gap-2 self-center py-1 text-sm font-semibold text-[var(--color-ink-subtle)] md:hidden',
} as const
