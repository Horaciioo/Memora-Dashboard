import { EDITING_MARK } from '@/declarations/ui/variants/controls'

/**
 * Inline edit styles
 * @type {Record<string, string>}
 */

export const INLINE_EDIT_STYLES = {
  block:
    '-mx-2 -my-1 cursor-text rounded-[var(--radius-sm)] px-2 py-1 transition-colors hover:bg-[var(--color-surface)]',
  text: '-mx-1 cursor-text rounded-[var(--radius-sm)] px-1 transition-colors hover:bg-[var(--color-surface)]',
  input: `rounded-[var(--radius-sm)] outline-none ${EDITING_MARK}`,
  // Input laid exactly over its read text
  line: '-mx-1 max-w-full field-sizing-content px-1 py-0 text-inherit [text-align:inherit]',
  area: 'block -mx-2 -my-1 w-full field-sizing-content resize-none px-2 py-1 text-inherit [text-align:inherit]',
  blockEditing: `-mx-2 -my-1 rounded-[var(--radius-sm)] px-2 py-1 ${EDITING_MARK}`,
  // Dashed field standing in for a creation row
  create:
    'w-full rounded-[var(--radius-md)] border border-dashed border-[var(--color-brand-400)] bg-[var(--color-surface)] px-4 py-3 text-sm outline-none focus:border-solid focus:ring-2 focus:ring-[var(--color-focus)]',
  createTile: 'min-h-16 text-center',
  placeholder: 'text-sm text-[var(--color-ink-subtle)] italic',
  // Blank markdown, same size as its editor line
  placeholderBlock: 'leading-[1.65] text-[var(--color-ink-subtle)] italic',
} as const
