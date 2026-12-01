/**
 * Objectives listed in the corner of a file
 * @type {Record<string, string>}
 */

export const OBJECTIVES_CARD = {
  list: 'flex flex-col gap-3',
  item: 'flex flex-col items-start gap-1',
  title: 'text-sm font-semibold',
  empty: 'text-sm text-[var(--color-ink-subtle)] italic',
  manage: 'mt-3 self-start',
} as const
