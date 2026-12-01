/**
 * Conversation history
 * @type {Record<string, string>}
 */

export const HISTORY_STYLES = {
  // Top right corner of page
  bar: 'fixed top-1.5 right-16 z-[45] flex items-center gap-1 md:top-6 md:right-8',
  // Placed on central menu
  panel: 'top-14 right-3 w-[26rem] max-md:left-3 max-md:w-auto md:top-20 md:right-8',
  row: 'shrink-0 cursor-pointer hover:bg-[var(--color-hover)]',
  rowCurrent: 'bg-[var(--color-hover)] font-bold',
  rowArchived: 'text-[var(--color-ink-subtle)]',
  age: 'ml-auto shrink-0 text-xs font-normal text-[var(--color-ink-subtle)] tabular-nums',
  // Replaces the composer
  closed:
    'mx-auto flex w-full max-w-3xl flex-col items-center gap-2 text-center text-sm text-[var(--color-ink-subtle)]',
} as const
