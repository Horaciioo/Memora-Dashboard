/**
 * Check-in index beside sheet
 * @type {Record<string, string>}
 */

export const REVIEW_DESK = {
  notes:
    'flex flex-col divide-y divide-[var(--color-border)] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] card-surface',
  note: 'flex flex-col gap-1.5 px-4 py-3 sm:px-5',
  noteEditable: 'cursor-pointer transition-colors hover:bg-[var(--color-hover)]',
} as const
